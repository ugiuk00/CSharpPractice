function fnLoading(div1, div2) {
    //로딩DIV생성
    try {
        $(div1).css("width", $(div2).width());     //loading 할 div의 width 가져오기
        $(div1).css("height", $(div2).height());   //loading 할 div의 height 가져오기
        $(div1 + " .masterkey_blink").css("padding-top", ($(div2).height()) / 2 - 15)  //loading 텍스트를 로딩div 가운데 맞추기
        $(div1).show();
    }
    catch (e) {

    }
}

//숫자만 입력가능
function onlyNumber(obj) {
    $(obj).keyup(function () {
        $(this).val($(this).val().replace(/[^0-9]/g, ""));
    });
}

//날짜 select box 초기화. (0 : sel~_0 , 1: sel~_1)
function fnCreateSelDay(type) {
    try
    { 
        var selYear = document.getElementById("ContentPlaceHolder1_selYear_" + type);
        var selMonth = document.getElementById("ContentPlaceHolder1_selMonth_" + type);
        var selDay = document.getElementById("selDay_" + type);
        selDay.options.length = 0;

        var year = selYear.options[selYear.selectedIndex].value;
        var month = selMonth.options[selMonth.selectedIndex].value;

        //선택된 달의 마지막 일자를 구함
        var lastDay = (new Date(year, month, 0)).getDate();

        for (var i = 1; i <= lastDay; i++) {
            var day = document.createElement("option");
            day.text = i;
            day.value = i;
            selDay.options.add(day);

            if (i == 1) { //1일에 selected
                day.selected = true;
            }
        }
    }
    catch (e) {
        console.log(e);
    }
}

$(function () {

    var result = true;
    var i=0;
    while (result)
    {
        if ($("#selDay_"+i).length)
        {
            fnCreateSelDay(i);
            $("#selDay_" + i).val(new Date().getDate());
            i = i + 1;
        }
        else
        {
            result = false;
        }
    }
});

function fnAgnmSearch() {
    //대리점 검색(텍스트박스 입력 후 엔터치면 자동 검색)
    var agnm = $('#txtSearchAgent').val();
    var agcd = $('#ContentPlaceHolder1_ddlAgent option').size();
    var agcdv = $('#ContentPlaceHolder1_ddlAgent');
    var searchAgnm = $('#txtSearchAgent').val();
    var patt = new RegExp(searchAgnm);

    var text = "";
    for (var i = 0; i < agcd; i++) {
        text = $("#ContentPlaceHolder1_ddlAgent option:eq(" + i + ")").text();

        if (patt.test(text) == true) {
            $("#ContentPlaceHolder1_ddlAgent option:eq(" + i + ")").attr('selected', 'selected');
            break;
        }
    }
}


//한글 입력 금지 function
function fnNoKor() {
    validCheck = {
        keyDown: function (e) {
            var key;
            if (window.event)
                key = window.event.keyCode; //IE
            else
                key = e.which; //firefox
            var event;
            if (key == 0 || key == 8 || key == 46 || key == 9) {
                event = e || window.event;
                if (typeof event.stopPropagation != "undefined") {
                    event.stopPropagation();
                } else {
                    event.cancelBubble = true;
                }
                return;
            }
            if (key < 48 || (key > 57 && key < 96) || key > 105 || e.shiftKey) {
                e.preventDefault ? e.preventDefault() : e.returnValue = false;
            }
        },
        keyUp: function (e) {
            var key;
            if (window.event)
                key = window.event.keyCode; //IE
            else
                key = e.which; //firefox
            var event;
            event = e || window.event;
            if (key == 8 || key == 46 || key == 37 || key == 39)
                return;
            else
                event.target.value = event.target.value.replace(/[^0-9]/g, "");
        },
        focusOut: function (ele) {
            ele.val(ele.val().replace(/[^0-9]/g, ""));
        }
    };
}


/*날짜세팅(드롭다운용)*/
function fnSelDay(type) {
    //오늘일자 기준
    var endday = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    var startday = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

    //검색일자기준
    //var endday = new Date($("#ContentPlaceHolder1_selYear_1").val(), $("#ContentPlaceHolder1_selMonth_1").val()-1, $("#selDay_1").val());
    //var startday = new Date($("#ContentPlaceHolder1_selYear_1").val(), $("#ContentPlaceHolder1_selMonth_1").val()-1, $("#selDay_1").val());


    if (type == "1") { //1일전
        startday.setDate(startday.getDate() - 1);
        endday.setDate(endday.getDate() - 1);
    } else if (type == "2") { //일주일
        startday.setDate(startday.getDate() - 7);
    } else if (type == "3") { //한달
        if (startday.getDate() == (new Date(startday.getFullYear(), startday.getMonth() + 1, 0)).getDate()) {
            startday.setDate(1);
        }
        else {
            startday.setMonth(startday.getMonth() - 1);
            startday.setDate(startday.getDate() + 1);
        }
    } else if (type == "4") { //이번달
        startday.setDate(1);
    } else if (type == "5") { //저번달
        startday.setDate(1);
        startday.setMonth(startday.getMonth() - 1);

        endday.setDate(0);
    }

    //시작일
    var selYear_0 = document.getElementById("ContentPlaceHolder1_selYear_0");
    var selMonth_0 = document.getElementById("ContentPlaceHolder1_selMonth_0");
    var selDay_0 = document.getElementById("selDay_0");
    selDay_0.options.length = 0;

    selYear_0.value = startday.getFullYear();
    selMonth_0.value = startday.getMonth() + 1;

    var lastDay = (new Date(startday.getFullYear(), startday.getMonth() + 1, 0)).getDate();

    for (var i = 1; i <= lastDay ; i++) {
        var day = document.createElement("option");
        day.text = i;
        day.value = i;
        selDay_0.options.add(day);

        if (i == startday.getDate()) { //1일에 selected
            day.selected = true;
        }
    }

    //종료일
    var selYear_1 = document.getElementById("ContentPlaceHolder1_selYear_1");
    var selMonth_1 = document.getElementById("ContentPlaceHolder1_selMonth_1");
    var selDay_1 = document.getElementById("selDay_1");
    selDay_1.options.length = 0;


    selYear_1.value = endday.getFullYear();
    selMonth_1.value = endday.getMonth() + 1;

    var lastDay = (new Date(endday.getFullYear(), endday.getMonth() + 1, 0)).getDate();

    for (var i = 1; i <= lastDay ; i++) {
        var day = document.createElement("option");
        day.text = i;
        day.value = i;
        selDay_1.options.add(day);

        if (i == endday.getDate()) { //1일에 selected
            day.selected = true;
        }
    }

}



function fnLoadingStart_full() {
    //로딩DIV생성
    try {
        $("#ld-master").show();
        $("#mainwrap").css("height", "100vh");
        $("#mainwrap").css("overflow", "hidden");
    }
    catch (e) {

    }
}

function fnLoadingEnd_full() {
    //로딩DIV생성
    try {
        $("#ld-master").hide();
        $("#mainwrap").css("height", "");
        $("#mainwrap").css("overflow", "");
    }
    catch (e) {

    }
}


//비밀번호 유효성 검사(실시간)
function fnCheckPw_M() {

    var pw = "";
    pw = $("#ContentPlaceHolder1_newPass_1").val();


    var hArr = new Array();
    var hObj = new Object();
    hObj.type = "15";
    hArr.push(hObj);

    var bArr = new Array();
    var bObj = new Object();
    bObj.pw = pw;
    bArr.push(bObj);

    var totObj = new Object();
    totObj.header = hArr;
    totObj.body = bArr;

    $.ajax({
        method: "post",
        url: "/common/component/agentInfo/AjaxAgentInfo.aspx",
        data: JSON.stringify(totObj),
        dataType: "json",
        beforeSend: function () {
            console.log(JSON.stringify(totObj));
        },
        success: function (data) {

            //console.log(data);

            var result = data.RESULT;
            var result_msg = data.RESULT_MSG;

            if (result == "Y") {
                checkPw_master = "Y";
                $("#ContentPlaceHolder1_checkPwNoti_master").addClass('pass');
                $("#ContentPlaceHolder1_checkPwNoti_master").removeClass('noPass'); 
            } else {
                checkPw_master = "N";
                $("#ContentPlaceHolder1_checkPwNoti_master").addClass('noPass');
                $("#ContentPlaceHolder1_checkPwNoti_master").removeClass('pass');
            }

            $("#ContentPlaceHolder1_checkPwNoti_master").empty();
            $("#ContentPlaceHolder1_checkPwNoti_master").text(result_msg);
             
        },
        error: function (data, status, err) {

            return;

        }
    });
}

//등록 모달
function fnInsertModal_common(type) {

    //모달 위치 초기화
    $(".modal-content").css("left", "0px");
    $(".modal-content").css("top", "0px");

    var modal = document.getElementById("div" + type + "Modal");
    modal.style.display = "block";

}
//모달닫기
function fnCloseModal_common(type) {
    //모달창 닫기
    var modal = document.getElementById("div" + type + "Modal");
    modal.style.display = "none";
}

//엑셀다운로드 이력남기기
function fnExcelDownload(menucd)
{
    try
    { 

        var hArr = new Array();
        var hObj = new Object();
        hObj.type = "15";
        hArr.push(hObj);

        var bArr = new Array();
        var bObj = new Object();
        bObj.pw = pw;
        bArr.push(bObj);

        var totObj = new Object();
        totObj.header = hArr;
        totObj.body = bArr;

        $.ajax({
            method: "post",
            url: "/common/component/agentInfo/AjaxAgentInfo.aspx",
            data: JSON.stringify(totObj),
            dataType: "json",
            beforeSend: function () {
                console.log(JSON.stringify(totObj));
            },
            success: function (data) {

                console.log(data);

                var result = data.RESULT;
                var result_msg = data.RESULT_MSG;

            },
            error: function (data, status, err) {

                return;

            }
        });
    }
    catch(e)
    {
        console.log(e);
    }
}

// 모달오픈
function fnOpenModal(id) {
    var modal = document.getElementById(id);
    modal.style.display = "block";
}


//엑셀모달클로즈
function fnCloseExcelModal(modal) {
    $("#" + modal).hide();
}



//엑셀사유,다운로드 동합 202207
var excelDownGrid, excelDownData, excelDownName, excelDownCondition;
function fnStartExcelDown() {
    fnOpenModal("divExcelReasonModal");
    try {
        var menuUrl = window.location.pathname; //메뉴경로
        var reason = $("#sel_excelReason").val(); //사유
        if (reason == "04") {
            reason = $("#txt_excelReason").val();  //기타 
            if (reason == null || reason.length < 2) {
                alert("사유를 2자리 이상 입력해 주세요.");
                return;
            }
        } else {
            reason = $("#sel_excelReason option:selected").text();
        }
        var password = $("#excelPassword").val(); //비밀번호

        //비밀번호 유효성체크
        var checkNumber = password.search(/[0-9]/g);
        var checkEnglish = password.search(/[a-z]/ig);

        if (password == null || password.length == 0) {
            alert("엑셀 비밀번호를 입력해 주세요.");
            return;
        }

        if (password.length !=4 ) {
            alert("[비밀번호] 4자리로 입력해주세요.");
            return;
        }
        //else if (!/^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,25}$/.test(password)) {
        //    alert('[비밀번호] 숫자+영문자+특수문자 조합으로 8자리 이상 사용해야 합니다.');
        //    return;
        //} else if (checkNumber < 0 || checkEnglish < 0) {
        //    alert("[비밀번호] 숫자와 영문자를 혼용하여야 합니다.");
        //    return;
        //}

        var dataHeader = new Array();
        for (var i = 0; i < excelDownGrid.getVisibleColumns().length; i++) {
            var gridHObj = new Object();
            if (excelDownGrid.getVisibleColumns()[i].caption && excelDownGrid.getVisibleColumns()[i].dataField) {
                gridHObj.seq = i;
                gridHObj.caption = excelDownGrid.getVisibleColumns()[i].caption;
                gridHObj.dataField = excelDownGrid.getVisibleColumns()[i].dataField;
                dataHeader.push(gridHObj);
            }

        }

        var hArr = new Array();
        var hObj = new Object();
        hObj.type = "02";
        hArr.push(hObj);

        var bArr = new Array();
        var bObj = new Object();
        bObj.menuUrl = menuUrl; //메뉴
        bObj.remark = reason; //다운로드 사유
        bObj.password = password; //비밀번호
        bObj.dataHeader = dataHeader; //엑셀헤더
        bObj.dataBody = excelDownData; //엑셀바디 
        bObj.fileName = excelDownName; //파일명
        bObj.condition = excelDownCondition; //조회조건
        bObj.mskfg = $("#selMskYn").val();
        bArr.push(bObj);

        console.log(bObj);

        var totObj = new Object();
        totObj.header = hArr;
        totObj.body = bArr;
        
        $.ajax({
            method: "post",
            url: "/common/component/common/AjaxCommon.aspx",
            data: JSON.stringify(totObj), //Array를 JSON string형태로 변환
            dataType: "json",
            contentType: 'application/json',
            timeout: 300000,
            beforeSend: function () {
                //로딩 창 출력
                fnLoading("#ld_excelReason", "#divExcelReasonArea");
            },
            success: function (data) {
                console.log(data);
                $("#ld_excelReason").hide();
                if (data["RESULT"] == "Y") {
                    fnMovetofileDown(data["URL"]);
                } else {
                    alert(data["RESULTMSG"]);
                }
            },
            error: function(xhr, status, error) {
                console.log(status);
                console.log(error);
        }
        });
    }
    catch (e) {
        console.log(e);
    }
}


//파일다운로드페이지 이동
function fnMovetofileDown(url) {
    $('#ld_excelReason').hide();
    post_to_url('/view/file/fileDown.aspx', { 'url': url });
    fnCloseExcelModal("divExcelReasonModal");
}


//[POST JS]
/*
 * path : 전송 URL
 * params : 전송 데이터 {'q':'a','s':'b','c':'d'...}으로 묶어서 배열 입력
 * method : 전송 방식(생략가능)
 */
function post_to_url(path, params, method) {
    method = method || "post"; // Set method to post by default, if not specified.
    // The rest of this code assumes you are not using a library.
    // It can be made less wordy if you use one.
    var form = document.createElement("form");
    form.setAttribute("method", method);
    form.setAttribute("action", path);
    for (var key in params) {
        var hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", key);
        hiddenField.setAttribute("value", params[key]);
        form.appendChild(hiddenField);
    }
    document.body.appendChild(form);
    form.submit();
}




//엑셀 다운로드 사유 셀렉트
function fnSelExcelReason() {
    if ($("#sel_excelReason").val() == "04") {
        $("#txt_excelReason").show();
    } else {
        $("#txt_excelReason").hide();
    }
}