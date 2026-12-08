// 내일의 보물 감정쇼 설정 파일
// 이 앱 전용 Firebase 프로젝트의 설정값을 넣는 곳이에요.
// Firebase 콘솔 › 프로젝트 설정 › 내 앱 › 웹 앱의 firebaseConfig 값을 아래 firebase: 자리에 붙여 넣으세요.
// 값이 비어 있으면(null) 학생 화면은 각자 기기에만 저장하며 그대로 작동해요.
window.WKS_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDfJvxxBVYYULZrs0LmE7NhvHtwQNQbayA",
    authDomain: "worth-keeping-50187.firebaseapp.com",
    projectId: "worth-keeping-50187",
    storageBucket: "worth-keeping-50187.firebasestorage.app",
    messagingSenderId: "457660490324",
    appId: "1:457660490324:web:ff7d02a53dac9720a003c1"
  },
  // 예시)
  // firebase: {
  //   apiKey: "AIza...",
  //   authDomain: "worth-keeping.firebaseapp.com",
  //   projectId: "worth-keeping",
  //   storageBucket: "worth-keeping.firebasestorage.app",
  //   messagingSenderId: "1234567890",
  //   appId: "1:1234567890:web:abcdef"
  // },

  // 학생 기록이 저장되는 Firestore 컬렉션 이름이에요. 명단은 "pass2026_roster"에 저장돼요.
  // 바꾸면 firestore.rules 안의 pass2026 부분도 똑같이 바꿔야 해요.
  collection: "pass2026"
};
