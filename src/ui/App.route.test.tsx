// @vitest-environment jsdom
import {act} from 'react';
import {createRoot,type Root} from 'react-dom/client';
import {afterEach,describe,expect,it} from 'vitest';
import App from './App';
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT?:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
describe('Pattern Recall route integration',()=>{
 let root:Root|undefined,host:HTMLDivElement|undefined;
 afterEach(()=>{if(root)act(()=>root?.unmount());host?.remove();root=undefined;host=undefined;window.history.replaceState({},'','/');});
 it('opens the Pattern Recall TV screen without replacing the bowling default',()=>{
  window.history.replaceState({},'','/?game=pattern-recall');
  host=document.createElement('div');document.body.append(host);root=createRoot(host);act(()=>root?.render(<App/>));
  expect(host.textContent).toContain('Pattern Recall');expect(host.textContent).toContain('ROUND 1 / 5');
 });
 it('routes the phone controller separately and leaves it disconnected without a TV preview',()=>{
  window.history.replaceState({},'','/?game=pattern-recall&screen=controller');
  host=document.createElement('div');document.body.append(host);root=createRoot(host);act(()=>root?.render(<App/>));
  expect(host.textContent).toContain('PHONE CONTROLLER');expect(host.textContent).toContain('연결 대기 중');
 });
});
