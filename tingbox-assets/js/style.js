$(document).ready(function () {
  $("#Nems-detail").owlCarousel({
    items: 1,
    navigation: false,
    slideSpeed: 500,
    paginationSpeed: 800,
    rewindSpeed: 1000,
    singleItem: true,
    autoPlay: true,
    stopOnHover: true,
  });

  $("#Nejs-slide").owlCarousel({
    items: 1,
    navigation: true,
    slideSpeed: 500,
    paginationSpeed: 800,
    rewindSpeed: 1000,
    singleItem: true,
    autoPlay: true,
    stopOnHover: true,
    nav: true,
    loop: true,
  });

  $("#Nextpay-pay").owlCarousel({
    // items:4,
    slideSpeed: 500,
    paginationSpeed: 800,
    rewindSpeed: 1000,
    autoPlay: true,
    stopOnHover: true,
    loop: true,
    margin: 20,
    nav: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 2,
      },
      1000: {
        items: 4,
      },
    },
  });

  $(".big-ads-desktop").hide();
  $(".small-ads").click(function () {
    $(".big-ads-desktop").slideToggle();
  });

  $("#title-mobile").click(function () {
    $("#listnews").slideToggle();
  });

  $(".tb-slide").owlCarousel({
    stagePadding: 30,
    loop: true,
    margin: 10,
    nav: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 2,
      },
    },
  });
});

$(document).ready(function () {
  if ($("nav.navbar").length) {
    const n = $("nav.navbar .hassubmenu .nav-link");
    n.hover(
      function () {
        $(this).parents().removeClass("hover");
        $(this).parents().removeClass("hover");
        $(this)
          .parents()
          .find(".submenu")
          .css("visibility", "visible")
          .css("opacity", "0")
          .css("display", "none");
        $(this)
          .parents()
          .find(".bg-gray")
          .css("visibility", "visible")
          .css("opacity", "0")
          .css("display", "none");

        $(this).parent().addClass("hover"),
          $(this)
            .parent(".hover")
            .find(".submenu")
            .css("visibility", "visible")
            .css("opacity", "1")
            .css("display", "block");
        $(this).parent().addClass("hover"),
          $(this)
            .parent(".hover")
            .find(".bg-gray")
            .css("visibility", "visible")
            .css("opacity", "1")
            .css("display", "block");
      },
      function () {
        let submenu = $(this).parent().find(".submenu:hover");
        if (submenu.length != 0) {
          console.log(1);
        } else {
          $(this).parent().removeClass("hover"),
            $(this)
              .parent()
              .find(".submenu")
              .css("visibility", "visible")
              .css("opacity", "0")
              .css("display", "none");
          $(this).parent().removeClass("hover"),
            $(this)
              .parent()
              .find(".bg-gray")
              .css("visibility", "visible")
              .css("opacity", "0")
              .css("display", "none");
        }
      }
    );
    const m = $(".bg-gray");
    m.hover(
      function () {
        $(this).parents().removeClass("hover"),
          $(this)
            .parents()
            .find(".submenu")
            .css("visibility", "visible")
            .css("opacity", "0")
            .css("display", "none");
        $(this).parents().removeClass("hover"),
          $(this)
            .parents()
            .find(".bg-gray")
            .css("visibility", "visible")
            .css("opacity", "0")
            .css("display", "none");
      },
      function () {}
    );
    // console.log($("#navbarSupportedContent").hasClass("hassubmenu"))
  }
});
const links = document.querySelectorAll(".item-link");
for (const link of links) {
  link.addEventListener("click", clickHandler);
}
const ham = document.getElementById('ham');
ham.addEventListener('click', function () {
  document.body.classList.toggle('nav-is-toggled');
});
const ham1 = document.getElementById('closemenu');
ham1.addEventListener('click', function () {
  document.body.classList.toggle('nav-is-toggled');
});

function clickHandler(e) {
  e.preventDefault();
  const href = this.getAttribute("href");
  const offsetTop = document.querySelector(href).offsetTop - 80;
  scroll({
    top: offsetTop,
    behavior: "smooth",
  });
}
$(document).ready(function () {
  $(".small-ads").click(function (e) {
    $(".Nextpay-header").toggleClass("show-menu");
  });
  $(window).click(function (event) {
    var $target = $(event.target);
    var $parent = $target.closest(".Nextpay-header");
    var $show = $target.closest(".small-ads");
    if ($parent.length == 0 && $show.length == 0) {
      var $menu = $(".Nextpay-header");
      $menu.removeClass("show-menu");
    }
  });
});

function rangeSlide(value) {
  document.getElementById("rangeValue").innerHTML = value;
}
$(document).ready(function () {
  var totalItems = $(".item").length;
  var currentIndex = $("div.item.active").index() + 1;

  var down_index;
  $(".num").html("" + currentIndex + "/" + totalItems + "");

  $(".next").click(function () {
    currentIndex_active = $("div.item.active").index() + 2;
    if (totalItems >= currentIndex_active) {
      down_index = $("div.item.active").index() + 2;
      $(".num").html("" + currentIndex_active + "/" + totalItems + "");
    }
  });

  $(".prev").click(function () {
    down_index = down_index - 1;
    if (down_index >= 1) {
      $(".num").html("" + down_index + "/" + totalItems + "");
    }
  });
});

// Scrool-top
$(document).ready(function () {
  var toTop = $(".go_top");
  toTop.on("click", function () {
    $("html, body").animate(
      {
        scrollTop: $("html, body").offset().top,
      },
      400
    );
  });

  $(window).scroll(function () {
    // declare variable
    var topPos = $(this).scrollTop();

    // if user scrolls down - show scroll to top button
    if (topPos > 750) {
      $(toTop).css("opacity", "1");
    } else {
      $(toTop).css("opacity", "0");
    }
  });
});

$(document).ready(function () {
  var toTop = $(".go_shop");
  toTop.on("click", function () {
    $("#ordered").animate(
      {
        scrollTop: $("html, body").offset().top,
      },
      400
    );
  });
  $(window).scroll(function () {
    // declare variable
    var topPos = $(this).scrollTop();

    // if user scrolls down - show scroll to top button
    if (topPos > 750) {
      $(toTop).css("opacity", "1");
    } else {
      $(toTop).css("opacity", "0");
    }
  });
});
document.querySelector(".btn-listen").addEventListener("click", function () {
  const audio = document.getElementById("audio");
  const button = this;

  // Hàm để reset nút và audio về trạng thái ban đầu
  function resetButton() {
    button.classList.remove("animate", "playing", "paused");
    button.innerHTML =
      '<img src="tingbox-assets/img/play.svg" class="btn-icon"> Nghe thử loa';
    audio.currentTime = 0; // Đặt lại thời gian của audio về 0
  }

  // Xử lý khi bấm vào nút
  if (audio.paused) {
    audio.play();
    button.classList.add("animate", "playing");
    button.classList.remove("paused");
    button.innerHTML =
      '<img src="tingbox-assets/img/pause.svg" class="btn-icon"> Đang phát';
  } else {
    audio.pause();
    button.classList.add("paused");
    button.classList.remove("playing");
    // Giữ nguyên icon và text khi pause
  }

  // Khi audio kết thúc, reset lại nút và audio
  audio.onended = function () {
    resetButton();
  };
});

$(document).ready(function () {
  $(window).scroll(function () {
    if ($(document).scrollTop() > 1) {
      $(".nav-drill").animate(
        {
          top: "3px",
        },
        0
      );

      $(".nav-drill").delay(10).fadeIn(400);
    } else {
      $(".nav-drill").animate(
        {
          top: "40px",
        },
        0
      );
    }
  });
});
$(document).ready(function () {
  $(window).scroll(function () {
    if ($(document).scrollTop() > 1) {
      $(".header-section").animate(
        {
          top: "0",
        },
        0
      );

      $(".header-section").delay(10).fadeIn(400);
    } else {
      $(".header-section").animate(
        {
          top: "40px",
        },
        0
      );
    }
  });
});
$(document).ready(function () {
  $(".carousel").carousel({
    interval: 0,
  });
  $(".btn-next").click(function () {
    $(".carousel").carousel("next");
  });
});

$(".owl-carousel").owlCarousel({
  loop: true,
  nav: true,
  margin: 20,
  autoplay: true,
  items: 3.5,
  responsive: {
    0: {
      items: 1.5,
    },
    600: {
      items: 2,
    },
    1000: {
      items: 3.5,
    },
  },
});


let items = document.querySelectorAll(".slider .item");
let active = 1;
function loadShow() {
  items[active].style.transform = `none`;
  items[active].style.zIndex = 1;
  items[active].style.filter = "none";
  items[active].style.opacity = 1;
  // show after
  let stt = 0;
  for (var i = active + 1; i < items.length; i++) {
    stt++;
    items[i].style.transform = `translateX(${120 * stt}px) scale(${
      1 - 0.2 * stt
    }) perspective(16px) rotateY(-1deg)`;
    items[i].style.zIndex = -stt;
    items[i].style.filter = "blur(5px)";
    items[i].style.opacity = stt > 2 ? 0 : 0.6;
  }
  stt = 0;
  for (var i = active - 1; i >= 0; i--) {
    stt++;
    items[i].style.transform = `translateX(${-120 * stt}px) scale(${
      1 - 0.2 * stt
    }) perspective(16px) rotateY(1deg)`;
    items[i].style.zIndex = -stt;
    items[i].style.filter = "blur(5px)";
    items[i].style.opacity = stt > 2 ? 0 : 0.6;
  }
}
loadShow();
let next = document.getElementById("next");
let prev = document.getElementById("prev");
next.onclick = function () {
  active = active + 1 < items.length ? active + 1 : active;
  loadShow();
};
prev.onclick = function () {
  active = active - 1 >= 0 ? active - 1 : active;
  loadShow();
};
