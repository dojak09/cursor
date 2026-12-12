# 웨이퍼맵 불량 패턴 분류기

WM-811K 웨이퍼맵 데이터(Wu, Jang, Chen, 2015, IEEE Trans. Semiconductor Manufacturing 28(1))로 학습한 작은 인공 신경망(극좌표 특징 11개 → 은닉층 16개 ReLU → 소프트맥스 9개)이 웨이퍼맵의 불량 패턴을 분류하는 웹페이지입니다.

- `wafer/index.html`: 웹페이지 (학습된 가중치 포함, 외부 서버 불필요)
- `wafer/Code.gs`: 구글 앱스크립트 웹 앱 배포용 코드
