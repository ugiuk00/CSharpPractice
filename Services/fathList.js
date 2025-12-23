// fathList.js
var targetUrl = window.location.pathname; // 현재 페이지(fathList_kt.aspx)로 요청
var dataGrid_0 = null;

$(function () {
    $('#divSheet_0').hide();
    $('#ld-ml0').hide();

    // 1. 날짜 초기화 (레거시 common.js 활용)
    if (typeof fnCreateSelDay === "function") {
        fnCreateSelDay(0);
        fnCreateSelDay(1);
    }
    $("#ContentPlaceHolder1_selMonth_0").val(new Date().getMonth() + 1);
    $("#ContentPlaceHolder1_selMonth_1").val(new Date().getMonth() + 1);
    $("#selDay_0").val(new Date().getDate());
    $("#selDay_1").val(new Date().getDate());
});

// 조회 버튼 클릭 시 호출 (aspx의 onclick과 매칭)
function getFathInfo() {
    try {
        // 화면 정보 초기화
        $("#divSheet_0").hide();
        $('#tbProd_0').show();

        // 2. 요청값 검사 및 정리
        var year_0 = $('#ContentPlaceHolder1_selYear_0').val();
        var month_0 = $('#ContentPlaceHolder1_selMonth_0').val();
        var day_0 = $('#selDay_0').val();
        var year_1 = $('#ContentPlaceHolder1_selYear_1').val();
        var month_1 = $('#ContentPlaceHolder1_selMonth_1').val();
        var day_1 = $('#selDay_1').val();

        if (new Date(year_0, month_0 - 1, day_0) > new Date(year_1, month_1 - 1, day_1)) {
            alert('조회 시작일이 종료일을 넘었습니다. 다시 조회기간을 선택하여 주십시오.');
            return;
        }

        var startdt = year_0 + (month_0 >= 10 ? "" + month_0 : "0" + month_0) + (day_0 >= 10 ? "" + day_0 : "0" + day_0);
        var enddt = year_1 + (month_1 >= 10 ? "" + month_1 : "0" + month_1) + (day_1 >= 10 ? "" + day_1 : "0" + day_1);

        // 3. 레거시 규격 객체 생성 (header/body)
        var totObj = new Object();
        var hArr = [{ type: "01" }]; // aspx.cs의 switch문에 대응
        var bArr = [{ startdt: startdt, enddt: enddt }];
        
        totObj.header = hArr;
        totObj.body = bArr;

        $.ajax({
            method: "post",
            url: targetUrl,
            data: JSON.stringify(totObj),
            dataType: "json",
            timeout: 300000,
            beforeSend: function () {
                fnLoading("#ld-ml0", "#divSpread_0"); // common.js 로딩 함수
            },
            success: function (data) {
                $('#ld-ml0').hide();
                
                // Ajaxkt_discount 방식은 data.DATA를 사용함
                if (!data.DATA || data.DATA.length == 0) {
                    $('#tbProd_0').show();
                    alert('검색결과가 없습니다.');
                    return;
                }

                $('#tbProd_0').hide();
                $("#divSheet_0").show();

                // 4. 컬럼 정의 (DevExtreme 방식)
                var columns = [
                    { caption: "트랜잭션 ID", dataField: "TRANS_ID", alignment: "center" },
                    { caption: "결과코드", dataField: "RESULT_CD", alignment: "center" },
                    { caption: "인증 URL", dataField: "URL", alignment: "left" },
                    { caption: "요청시간", dataField: "REQ_DT", alignment: "center" },
                    { caption: "상태", dataField: "STATUS", alignment: "center" },
                    { caption: "등록일시", dataField: "ENT_DT", alignment: "center" }
                ];

                // 5. dxDataGrid 인스턴스 생성
                dataGrid_0 = $("#divSheet_0").dxDataGrid({
                    dataSource: data.DATA,
                    columns: columns,
                    filterRow: { visible: true },    // 검색필터
                    headerFilter: { visible: true },  // 헤더필터
                    showBorders: true,
                    showColumnLines: true,
                    showRowLines: true,
                    columnAutoWidth: true,
                    allowColumnResizing: true,
                    scrolling: { mode: "virtual" },   // 가상 스크롤 (대량 데이터 최적화)
                    paging: { enabled: false }
                }).dxDataGrid("instance");
            },
            error: function (data, status, err) {
                alert("서버와의 통신이 실패했습니다.");
                $('#ld-ml0').hide();
                $('#tbProd_0').show();
            }
        });
    } catch (e) {
        alert("실행 중 에러: " + e.message);
    }
}