/**
 * 웨이퍼맵 불량 패턴 분류기 - Google Apps Script 웹 앱
 * 사용법: Apps Script 프로젝트에 이 파일(Code.gs)과 index.html을 넣고
 *        [배포] > [새 배포] > 유형 '웹 앱'으로 배포하면 웹페이지 주소가 생긴다.
 */
function doGet() {
  // index.html 파일을 읽어 웹페이지로 돌려준다.
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('웨이퍼맵 불량 패턴 분류기')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
