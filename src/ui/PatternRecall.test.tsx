// @vitest-environment jsdom
import {act} from 'react';
import {createRoot,type Root} from 'react-dom/client';
import {afterEach,describe,expect,it} from 'vitest';
import PatternRecallApp from './PatternRecall';
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT?:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
describe('Pattern Recall TV and controller presentation',()=>{
 let root:Root|undefined,host:HTMLDivElement|undefined;
 function mount(screen:'tv'|'controller'='tv'){host=document.createElement('div');document.body.append(host);root=createRoot(host);act(()=>root?.render(<PatternRecallApp screen={screen}/>));return host;}
 afterEach(()=>{if(root)act(()=>root?.unmount());host?.remove();root=undefined;host=undefined;});
 it('shows a numbered shape-and-text sequence on TV',()=>{
  const target=mount();expect(target.textContent).toContain('Pattern Recall');expect(target.querySelectorAll('.pattern-sequence-item')).toHaveLength(3);
  expect(target.querySelector('.pattern-sequence')?.textContent).toMatch(/[ABCD]/);
  expect(target.querySelector('.pattern-sequence')?.textContent).toMatch(/원|삼각형|네모|별/);
  expect(target.querySelector('[role="status"][aria-live="polite"]')).not.toBeNull();
 });
 it('transitions from memorizing to accessible tile input',()=>{
  const target=mount(),start=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('기억 완료'));
  expect(start).toBeTruthy();act(()=>start?.click());expect(target.textContent).toContain('순서 입력');
  expect(target.querySelectorAll('.pattern-choice')).toHaveLength(4);
  expect(target.querySelector('.pattern-choice')?.getAttribute('aria-label')).toContain('원');
  expect(target.textContent).toContain('키보드 1–4');
 });
 it('shows the local-only controller and a disconnected state',()=>{
  const target=mount('controller');expect(target.textContent).toContain('TV 화면을 같은 기기');
  expect(target.textContent).toContain('LAN 통신은 제공하지 않습니다');expect(target.querySelector('.pattern-choice-grid')).toBeNull();
 });
});
