/* 달력 */
$(function () {
  //$(".datepicker").datepicker({
  //    //dateFormat: "yy/mm/dd"
  //    dateFormat: 'yy-mm-dd', // 데이터는 yyyy-MM-dd로 나옴
  //    closeText: '닫기',
  //    prevText: '이전달',
  //    nextText: '다음달',
  //    currentText: '오늘',
  //    monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  //    monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  //    dayNames: ['일', '월', '화', '수', '목', '금', '토'],
  //    dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
  //    dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
  //    weekHeader: 'Wk',
  //    firstDay: 0,
  //    isRTL: false,
  //    duration: 200,
  //    showAnim: 'show',
  //    //changeMonth: true,
  //    //changeYear: true,
  //    //yearRange: 'c-10:c',
  //    showMonthAfterYear: true,
  //    yearSuffix: '년',
  //    showOtherMonths: true, // 나머지 날짜도 화면에 표시
  //    selectOtherMonths: true, // 나머지 날짜에도 선택을 하려면 true
  //});
  //$("#startDt").val($.datepicker.formatDate('yy-mm-dd', new Date()));
  //$("#endDt").val($.datepicker.formatDate('yy-mm-dd', new Date()));
  ////url parameter 받아오는 함수
  //$.urlParam = function (name) {
  //    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
  //    if (results == null) {
  //        return null;
  //    }
  //    else {
  //        return results[1] || 0;
  //    }
  //}
  //var mdn = $.urlParam('mdn'); //전화번호
  //mdn = decodeURI(mdn);
  //if (mdn != 'null' && mdn != "") {
  //    $("#selCustInfo").val('A.PRODNO');
  //    $("#txtCustInfo").val(mdn);
  //    //datepicker 1년전일자 반영
  //    var oneYearAgo = new Date();
  //    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  //    var formatted = $.datepicker.formatDate('yy-mm-dd', oneYearAgo);
  //    $("#startDt").val(formatted);
  //    $('#startDt').datepicker('setDate', oneYearAgo); // UI에 반영 (날짜만)
  //    $("#endDt").val($.datepicker.formatDate('yy-mm-dd', new Date()));
  //    fnOpenList();
  //}
});

//체크박스 전체 선택
function totalCheck() {
  if ($("input[name='masterstatus']").is(":checked")) {
    $("input[name='masterstatus']").prop("checked", false);
  } else {
    $("input[name='masterstatus']").prop("checked", true);
  }
}

//체크박스 선택 해제
function cancelCheck() {
  if ($("input[name='masterstatus']").is(":checked")) {
    $("input[name='masterstatus']").prop("checked", false);
  }
}

//상태 코드 체크박스로 만들기
function fnMasterstatus() {
  try {
    var totObj = new Object();
    var hArr = new Array();
    var hObj = new Object();
    hObj.type = "03";
    hArr.push(hObj);

    totObj.header = hArr;

    var targetUrl = "/common/component/open/lg/AjaxOpen_nac_list.aspx";

    $.ajax({
      method: "post",
      url: targetUrl,
      data: JSON.stringify(totObj),
      dataType: "json",
      beforeSend: function () {},
      success: function (data) {
        var returnData = data;
        //console.log(data);

        var html = "";
        for (var i = 0; i < data.length; i++) {
          if (i == 0 || i % 9 == 0) {
            html += "<div class='masterstatusDiv'>";
          }

          html +=
            "<input type='checkbox' name='masterstatus' id='type" +
            i +
            "' value='" +
            returnData[i]["MST3CD"] +
            "' checked />" +
            "";
          html +=
            "<label for = 'type" +
            i +
            "' >" +
            "<span>" +
            returnData[i]["CDNM"] +
            "</span></label>";

          if (i % 9 == 8 || i == data.length) {
            html += "</div>";
          }
        }
        $("#masterstatus").append(html);
      },
    });
  } catch (e) {
    console.log(e);
  }
}

//상태 코드 체크박스로 만들기
function fnMasterstatus_sk(type) {
  try {
    var totObj = new Object();
    var hArr = new Array();
    var hObj = new Object();
    hObj.type = "03";
    hArr.push(hObj);

    var bArr = new Array();
    var bObj = new Object();
    bObj.type = type;
    bArr.push(bObj);

    totObj.header = hArr;
    totObj.body = bArr;

    var targetUrl = "/common/component/open/sk/AjaxOpen_nac_list.aspx";

    $.ajax({
      method: "post",
      url: targetUrl,
      data: JSON.stringify(totObj),
      dataType: "json",
      beforeSend: function () {},
      success: function (data) {
        var returnData = data;
        console.log(data);

        var html = "";
        for (var i = 0; i < data.length; i++) {
          if (i == 0 || i % 9 == 0) {
            html += "<div class='masterstatusDiv'>";
          }

          html +=
            "<input type='checkbox' name='masterstatus' id='type" +
            i +
            "' value='" +
            returnData[i]["MST3CD"] +
            "' checked />" +
            "";
          html +=
            "<label for = 'type" +
            i +
            "' >" +
            "<span>" +
            returnData[i]["CDNM"] +
            "</span></label>";

          if (i % 9 == 8 || i == data.length) {
            html += "</div>";
          }
        }
        $("#masterstatus").append(html);
      },
    });
  } catch (e) {
    console.log(e);
  }
}

/*일자조회퀵버튼*/
function fnSelDatepicker(type) {
  var startday = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate()
  );
  var endday = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate()
  );

  if (type == "") {
    //오늘
  } else if (type == "2") {
    startday.setDate(startday.getDate() - 7);
  } else if (type == "3") {
    if (
      startday.getDate() ==
      new Date(startday.getFullYear(), startday.getMonth() + 1, 0).getDate()
    ) {
      startday.setDate(1);
    } else {
      startday.setMonth(startday.getMonth() - 1);
      startday.setDate(startday.getDate() + 1);
    }
  }

  $("#startDt").val($.datepicker.formatDate("yy-mm-dd", startday));
  $("#endDt").val($.datepicker.formatDate("yy-mm-dd", endday));
}

/*이미지 상세보기*/
function fnViewDoc(url) {
  console.log("url: " + url);
  if (url == "") {
    alert("이미지가 없습니다.");
    return;
  }
  showImgWin(url);
}

/*이미지 팝업 띄우기*/
var imgObj = new Image();
function showImgWin(imgName) {
  imgObj.src = imgName;
  setTimeout("createImgWin(imgObj)", 100);
}
function createImgWin(imgObj) {
  if (!imgObj.complete) {
    setTimeout("createImgWin(imgObj)", 100);
    return;
  }

  if (imgObj.width > 1000) {
    imgObj.width = 1000;
  }
  if (imgObj.height > 800) {
    imgObj.height = 800;
  }

  imageWin = window.open(
    "",
    "imageWin",
    "width=" + imgObj.width + ",height=" + imgObj.height
  );
  imageWin.document.write("<html><body style='margin:0;'>");
  imageWin.document.write(
    "<img src='" +
      imgObj.src +
      "' style='width:" +
      imgObj.width +
      "px;height:" +
      imgObj.height +
      "px;'>"
  );
  imageWin.document.write("</body><html>");
  imageWin.document.title = imgObj.src;
}

function zoomInOut(flag) {
  var img = document.getElementById("popupImg"); //사이즈 변경할 이미지 객체

  var currentWidth = img.width;

  var currentHeight = img.height;

  var newWidth = 0;

  var newHeight = 0;

  if (flag == "in") {
    newWidth = parseInt(currentWidth * 1.3);

    newHeight = parseInt(currentHeight * 1.3);
  } else if ((flag = "out")) {
    newWidth = parseInt(currentWidth * 0.7);

    newHeight = parseInt(currentHeight * 0.7);
  }

  img.width = newWidth; //변경 할 사이즈 적용

  img.height = newHeight; //변경 할 사이즈 적용

  window.resizeTo(newWidth + 40, newHeight + 40); //해당팝업창 사이즈 재조정
}

//고객정보 조회하기 버튼 클릭시 나오는 모달창 닫기
function fnCloseModal() {
  var modal = document.getElementById("divCustModal");
  modal.style.display = "none";
}
