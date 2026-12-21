import { render } from 'preact';
import './brand/isla-tokens.css';
import './styles/base.css';
import './styles/app.css';
import { App } from './app';
import './styles/appearance.css';

if (import.meta.env.DEV) await import('preact/debug');

render(<App />, document.getElementById('app')!);
