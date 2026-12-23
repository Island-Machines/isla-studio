//! Cancellation-safe bounded line reader. Python jobs can write binary data and
//! arbitrarily long lines. Neither should close the reader or exhaust memory.
use tokio::io::{AsyncBufReadExt, AsyncRead, BufReader};

const MAX_LINE: usize = 256 * 1024;
pub struct Lines<R> {
    reader: BufReader<R>,
    pending: Vec<u8>,
    truncated: bool,
}
impl<R: AsyncRead + Unpin> Lines<R> {
    pub fn new(input: R) -> Self {
        Self {
            reader: BufReader::new(input),
            pending: vec![],
            truncated: false,
        }
    }
    pub async fn next_line(&mut self) -> std::io::Result<Option<String>> {
        loop {
            let buf = self.reader.fill_buf().await?;
            let eof = buf.is_empty();
            let len = buf.iter().position(|b| *b == b'\n');
            let n = len.unwrap_or(buf.len());
            let take = n.min(MAX_LINE - self.pending.len());
            self.truncated |= take < n;
            self.pending.extend_from_slice(&buf[..take]);
            self.reader.consume(n + usize::from(len.is_some()));
            if eof && self.pending.is_empty() {
                return Ok(None);
            }
            if eof || len.is_some() {
                let line = if self.truncated {
                    "[Output line larger than 256 KiB omitted]".into()
                } else {
                    String::from_utf8_lossy(&self.pending)
                        .trim_end_matches('\r')
                        .to_string()
                };
                self.pending.clear();
                self.truncated = false;
                return Ok(Some(line));
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[tokio::test]
    async fn skips_long_lines_and_handles_invalid_unicode() {
        let mut data = vec![b'a'; MAX_LINE * 5];
        data.extend_from_slice(b"\n\n\xffhello\r\nOK");
        let mut lines = Lines::new(&data[..]);
        assert!(
            lines
                .next_line()
                .await
                .unwrap()
                .unwrap()
                .contains("omitted")
        );
        assert_eq!(lines.next_line().await.unwrap().unwrap(), "");
        assert_eq!(lines.next_line().await.unwrap().unwrap(), "�hello");
        assert_eq!(lines.next_line().await.unwrap().unwrap(), "OK");
        assert!(lines.next_line().await.unwrap().is_none());
    }
}
