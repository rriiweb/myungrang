$(function () {
  $(window).scroll(function () {
    scrollCount();
    scrollHeader();
  })

  $('a').click(function (e) {
    if ($(this).attr('href') === '#') {
      e.preventDefault();
    }
  })

  /* header */
  // header nav scroll
  let navof = $('header nav').offset().top;  // 화면상단에서 nav까지의 거리
  function scrollHeader() {
    let curScroll = $(window).scrollTop();  // 현재 스크롤 위치
    if (curScroll > navof) {
      // on 클래스 추가 (header-그림자 / nav-fixed, top:0)
      $('header').addClass('on');
    } else {
      $('header').removeClass('on');
    }
  }

  // header up down
  $('header .mainmn > li > a').mouseenter(function () {
    /* .mainmn > li > a - [적용⭕-1] .mainmn > li > a hover */
    // a 글자
    $('header .mainmn > li').removeClass('on');
    $(this).parent('li').addClass('on');

    // a 밑줄
    let w = $(this).outerWidth();
    let aLeft = $(this).offset().left;
    let barLeft = $('header nav .under-bar').offset().left;

    if (barLeft > 0) {
      // 다른 a에서 이동할때
      $('header nav .under-bar').stop().animate({
        opacity: 1,
        left: aLeft + w / 2,
        width: w,
      }, 300)
    } else {
      // 처음 선택될때
      $('header nav .under-bar').css({
        opacity: 1,
        left: aLeft + w / 2,
        width: '0px',
        transform: 'translateX(-50%)',  /* 중앙에서 커지게 */
      }).stop().animate({
        width: w,
      }, 300)
    }

    // nav height, 배경
    $('nav').stop().animate({
      height: '255px',
    }, 200)
    $('.navbg').fadeIn(200);
  })

  $('header .mainmn').mouseleave(function () {
    // 나중에 animate 뒤에 function 넣어서 왔다갔다 허용

    /* .mainmn > li > a [적용❌] mainmn에서 나올때 */
    // a 글자
    $('header .mainmn > li').removeClass('on');

    // a 밑줄
    $('header nav .under-bar').stop().delay(400).animate({
      opacity: 0,
      width: '0px',
    }, 350)

    // nav height, 배경
    $('nav').stop().delay(400).animate({
      height: '65px',
    }, 350)
    $('.navbg').delay(400).fadeOut(350);
  })

  /* .mainmn > li > a - [적용⭕-2] .submn > li > a hover */
  $('header .submn > li > a').mouseenter(function () {
    let parentsLi = $(this).parents('.mainmn > li');
    let hasOn = parentsLi.hasClass('on');

    // a 글자
    $('header .mainmn > li').removeClass('on');
    parentsLi.addClass('on');

    // 같은 submn 안의 li a 끼리는 stop() 적용 막기위해 return
    if (hasOn) { return; }

    // a 밑줄
    let w = parentsLi.find('a').outerWidth();
    let aLeft = parentsLi.find('a').offset().left;

    $('header nav .under-bar').stop().animate({
      opacity: 1,
      left: aLeft + w / 2,
      width: w,
    }, 300)
  })

  // 마우스 잠깐 벗어날때 -> 안되는거 같음 ...
  /*
  let closeTimer = null;

  $('header .mainmn').mouseenter(function () {
    // 닫히려던 타이머 있으면 취소
    clearTimeout(closeTimer);

    $('nav').stop().animate({ height: '255px' }, 200);
    $('.navbg').stop().fadeIn(200);
  });

  $('header .mainmn').mouseleave(function () {
    // 바로 닫지 말고, 300ms 동안 다시 들어오면 닫기 취소
    closeTimer = setTimeout(function () {
      $('nav').stop().animate({ height: '65px' }, 350);
      $('.navbg').stop().fadeOut(350);
    }, 300); // ← 원하는 여유 시간
  });
  */

  /* slide */
  $('.main-slide a').click(function (e) {
    e.preventDefault();
  })

  // 재생 버튼
  $('.main-slide .play-btn').click(function () {
    $('.main-slide .play-btn').toggleClass('play');
    if ($(this).hasClass('play')) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }
  })




  /* count */
  let counted = false;

  function scrollCount() {
    const num1 = $(".count-area .num1");
    const num2 = $(".count-area .num2");

    // 요소가 존재할 경우만 처리
    if (num1.length === 0 || num2.length === 0) return;

    const numTop = num1.offset().top;

    if (!counted && $(window).scrollTop() + $(window).height() > numTop) {
      counted = true;
      // num1 애니메이션
      $({ countN: 0 }).animate(
        { countN: 327364562 },
        {
          duration: 2000,
          easing: "swing",
          step: function () {
            num1.text(Math.floor(this.countN).toLocaleString());
          },
          complete: function () {
            num1.text((327364562).toLocaleString());
          }
        }
      );

      // num2 애니메이션
      $({ countN: 0 }).animate(
        { countN: 717267 },
        {
          duration: 2000,
          easing: "swing",
          step: function () {
            num2.text(Math.floor(this.countN).toLocaleString());
          },
          complete: function () {
            num2.text((717267).toLocaleString());
          }
        }
      );
    }
  }




  /* our product */
  let i = -1;
  let isClicked = false;

  $('.product-slide .thumbs ul li.food').click(function () {
    // 1. 썸네일 (탭)
    $('.product-slide .thumbs ul li.food').removeClass('on');
    $(this).addClass('on');

    let curI = $(this).index();
    if (i === curI) return;

    // 2. 슬라이드 메인
    // 텍스트 박스
    $('.p-slides .p-slide .text-box').hide();
    $('.p-slides .p-slide').eq(curI).find('.text-box').show();

    // 이미지
    $('.p-slides .p-slide img').stop().animate({
      left: '200px',
      opacity: 0,
    }, 700);

    $('.p-slides .p-slide').eq(curI).find('img').css({
      left: '200px',
      opacity: 0,
    }).stop().animate({
      left: 0,
      opacity: 1,
    }, 700);

    i = curI;
    isClicked = true;
  })

  // 첫번째 li 강제로 클릭
  $('.product-slide .thumbs ul li').eq(0).trigger('click');

  // 3초마다 다음 슬라이드 자동재생
  let len = 6;
  setInterval(function () {
    if (isClicked) {
      isClicked = false;
      return;
    }

    let nextI = (i + 1) % len;
    $('.product-slide .thumbs ul li.food').eq(nextI).trigger('click');
  }, 3000);
})