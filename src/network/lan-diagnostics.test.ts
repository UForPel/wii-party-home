import {describe,expect,it} from 'vitest';
import {describeLanDiagnostics} from './lan-diagnostics';

describe('read-only LAN connection diagnostics',()=>{
 it('distinguishes a stale invite or explicitly closed room',()=>{
  expect(describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'rejected',rejectionReason:'room_not_found'})).toContain('초대가 오래되었거나');
 });
 it('distinguishes malformed room input',()=>{
  expect(describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'rejected',rejectionReason:'invalid_join'})).toContain('방 코드 형식');
 });
 it('reports the exact host origin mismatch without guessing an address',()=>{
  const message=describeLanDiagnostics({api:'available',currentOriginAllowed:false,connection:'reconnecting'});
  expect(message).toContain('허용 목록에 없습니다');
  expect(message).toContain('정확한 주소');
  expect(message).not.toMatch(/192\.168\./);
 });
 it('distinguishes an unavailable host endpoint from a WebSocket upgrade failure',()=>{
  const unavailable=describeLanDiagnostics({api:'unavailable',currentOriginAllowed:null,connection:'reconnecting'});
  const blocked=describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'reconnecting'});
  expect(unavailable).toContain('LAN 호스트 정보를 읽지 못했습니다');
  expect(blocked).toContain('WebSocket 연결이 완료되지 않았습니다');
 });
 it('explains that a TV host must refresh after its bootstrap credential rotates',()=>{
  expect(describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'rejected',rejectionReason:'invalid_tv_credential',role:'tv'})).toContain('TV 페이지를 새로고침');
 });
 it('reports a restored room after host restart',()=>{
  expect(describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'connected',restoredAfterRestart:true})).toContain('호스트 재시작 후');
 });
 it('does not confuse a normal reconnect with a new identity or new room',()=>{
  expect(describeLanDiagnostics({api:'available',currentOriginAllowed:true,connection:'connected'})).toContain('연결이 완료');
 });
});
