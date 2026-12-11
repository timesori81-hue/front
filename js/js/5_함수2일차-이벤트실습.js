console.log("js파일 연결됨");
//문서가 로드된 이후에 스크립트를 실행
//초기화 함수
window.addEventListener("load", function () {
  //화면에 요소 선택 가능
  //alert("msg2");
  //로그인 버튼
  let btn = document.querySelector(".btn");
  //console.log("btn", btn);

  //로그인 버튼이 클릭 되있으면 콘솔에 로그를 남겨봅시다
  //익명의 함수의 매개변수명은 내가 정함
  //이벤트핸들러를 통해서 이벤트를 추가 할 경우 함수의 첫번쨰 매개변수는
  //이벤트 객채(속성과 기능의 모음) 들어옵니다.
  //e,event라고 되어 있는 코드도 있어요
  btn.addEventListener("click", function (e) {
    //submit버튼의 경우 submit버튼이 가지고 있는 기본 이벤트를 제거
    //이벤트가 발생하면 첫번째 인자로 event객체를 전달
    e.preventDefault();
    console.log("로그인 버튼이 클릭 되었습니다");

    let email = document.querySelector("#email");
    //사용자의 입력값을 체크 : 유효성 검사(validation check)
    //이메일이 빈 문자열이면 메세지를 출력

    email.previousElementSibling.innerHTML = "이메일";
    email.previousElementSibling.classList.remove("text-danger");
    //if (email.value == "") {
    //falsy한 값을 사용한 제어문
    //"", 0, null, undefined = false
    if (!email.value) {
      console.log("이메일은 필수 입력 값");
      //이벤트가 발생한 요소
      console.log("e.target", e.target);
      //input필드가 가지고 있는 속성
      email.placeholder = "이메일을 입력해주세요";
      //이전 요소 형제를 선택
      email.previousElementSibling.innerHTML = "이메일은 필수 입력값 입니다";
      //email.previousElementSibling.style.color = "red";

      //클래스 속성의 값을 추가하거나 제거하기
      email.previousElementSibling.classList.add("text-danger");
      email.previousElementSibling.style.color = "red";
    }

    let pw = document.querySelector("#password");
    let lable = pw.previousElementSibling;

    lable.innerHTML = "비밀번호";
    lable.classList.remove("text-danger");

    // '' -> false
    if (!pw.value) {
      //필수 체크 - 값이 비어있는경우 사용자에게 입력을 유도
      //비밀번호의 입력칸이 비어있으면 실행
      pw.placeholder = "비밀번호를 입력해주세요";
      lable.innerHTML = "비밀번호를 입력해주세요";
      lable.classList.add("text-danger");
      lable.style.color = "red";
    }
  });
});

//alert("msg")
window.addEventListener("load", function () {
  let btn = document.querySelector("#loginTrigger");
  let modal = document.querySelector("#modalBackdrop");

  btn.addEventListener("click", function () {
    //로그인 버튼이 클릭되면 모달창을 보여준다
    modal.classList.add("show");
  });
  //백드롭을 클릭하면 모달창을 숨겨준다
  modal.addEventListener("click", function (e) {
    //실제 이벤트가 발생한 요소가 모달인지 확인
    //이벤트는 부모에게 전달
    console.log(e.target);
    //이벤트가 발생괸 위치가 모달인지 확인
    if (e.target === modal) {
      modal.classList.remove("show");
    }
    let mdclose = addEventListener("click", function () {
      modal.classList.remove("show");
    });
  });
});
