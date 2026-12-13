export type LanDiagnosticInput = {
  api: 'checking' | 'available' | 'unavailable';
  currentOriginAllowed: boolean | null;
  connection: 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'rejected';
  rejectionReason?: string;
  restoredAfterRestart?: boolean;
  role?: 'tv' | 'controller';
};

/** Produce safe, actionable LAN guidance without inspecting credentials, identities, or room contents. */
export function describeLanDiagnostics(input: LanDiagnosticInput): string {
  if (input.role === 'tv' && input.rejectionReason === 'invalid_tv_credential') {
    return 'TV 호스트 인증 정보가 더 이상 유효하지 않습니다. 호스트 프로세스가 재시작되었다면 TV 페이지를 새로고침하고 콘솔에 표시된 새 credential을 입력하세요. 저장된 방 복구 여부는 다시 연결한 뒤 확인합니다.';
  }
  if (input.rejectionReason === 'room_not_found' || input.rejectionReason === 'room_closed') {
    return '초대가 오래되었거나 TV에서 방을 닫았습니다. TV에서 새 방을 만든 뒤 새 QR 또는 링크로 참가하세요.';
  }
  if (input.rejectionReason === 'invalid_join' || input.rejectionReason === 'invalid_room_code') {
    return '방 코드 형식이 올바르지 않습니다. TV 화면에 표시된 코드를 다시 입력하세요.';
  }
  if (input.rejectionReason === 'participant_already_connected') {
    return '같은 브라우저 프로필의 컨트롤러 연결이 이미 활성화되어 있습니다. 이전 탭의 연결을 종료한 뒤 다시 연결하세요.';
  }
  if (input.rejectionReason === 'room_full') {
    return '이 방의 컨트롤러 참가 한도에 도달했습니다. TV 호스트에서 참가자 상태를 확인하세요.';
  }
  if (input.restoredAfterRestart) {
    return '호스트 재시작 후 저장된 방을 다시 찾았습니다. 컨트롤러 연결이 복구되었습니다.';
  }
  if (input.api === 'checking') {
    return '호스트가 제공하는 LAN 주소 정보를 확인하고 있습니다.';
  }
  if (input.api === 'unavailable') {
    return '현재 접속 주소에서 LAN 호스트 정보를 읽지 못했습니다. TV 호스트가 실행 중인지, TV와 휴대폰이 같은 Wi-Fi인지 확인하고 TV 콘솔에 표시된 정확한 주소로 다시 접속하세요. 주소를 추측하지 마세요.';
  }
  if (input.currentOriginAllowed === false) {
    return '현재 접속 주소가 호스트의 허용 목록에 없습니다. TV 호스트 콘솔에 표시된 인터페이스 이름과 정확한 주소를 확인하고 그 주소로 접속하세요.';
  }
  if (input.connection === 'connected') {
    return 'LAN 연결이 완료되었습니다. 플레이어 배정과 게임 입력 권한은 TV 호스트가 관리합니다.';
  }
  if (input.connection === 'reconnecting') {
    return '호스트의 HTTP 주소는 응답하지만 WebSocket 연결이 완료되지 않았습니다. 호스트 프로세스, /ws 업그레이드, 로컬 방화벽을 확인하세요. 자동 재연결은 계속 시도합니다.';
  }
  if (input.connection === 'rejected') {
    return '호스트가 연결을 거부했습니다. TV에서 방이 열려 있는지 확인하고, 새 방 코드가 필요한지 확인하세요.';
  }
  if (input.currentOriginAllowed === true) {
    return '현재 접속 주소는 호스트 허용 목록에 있습니다. TV 방이 열려 있는지 확인한 뒤 연결을 시도하세요.';
  }
  return 'TV 호스트에서 방을 열고, 호스트 콘솔에 표시된 정확한 LAN 주소로 접속하세요.';
}
