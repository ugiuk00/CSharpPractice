var targetUrl = "/common/component/data/Ajaxkt_discount.aspx";
var dataGrid_0 = null;

$(function () {
    $('#divSheet_0').hide();
    $('#ld-ml0').hide();

    //첫 화면에서 날짜는 현재 날짜로 초기화
    $("#ContentPlaceHolder1_selMonth_0").val(new Date().getMonth() + 1);
    $("#ContentPlaceHolder1_selMonth_1").val(new Date().getMonth() + 1);

    $("#selDay_0").val(new Date().getDate());
    $("#selDay_1").val(new Date().getDate());

    // 고객 조회 조건 변경 시 textbox 초기화
    $("#selSearchInfo").on("change", function () {
        $("#txtSearchInfo").val("");
    });
});

function fnOpenCount() {
    //화면 정보 초기화
    $("#divSheet_0").hide();
    $('#tbProd_0').show();

    var year_0 = $('#ContentPlaceHolder1_selYear_0').val();
    var month_0 = $('#ContentPlaceHolder1_selMonth_0').val();
    var day_0 = $('#selDay_0').val();
    var year_1 = $('#ContentPlaceHolder1_selYear_1').val();
    var month_1 = $('#ContentPlaceHolder1_selMonth_1').val();
    var day_1 = $('#selDay_1').val();

    if (new Date(year_0, month_0, 1) > new Date(year_1, month_1, 1)) {
        alert('조회 시작일이 종료일을 넘었습니다. 다시 조회기간을 선택하여 주십시오.');
        return;
    }

    var lopendt_0 = year_0 + (month_0 >= 10 ? "" + month_0 : "0" + month_0) +
        (day_0 >= 10 ? "" + day_0 : "0" + day_0);
    var lopendt_1 = year_1 + (month_1 >= 10 ? "" + month_1 : "0" + month_1) +
        (day_1 >= 10 ? "" + day_1 : "0" + day_1);

    var totObj = new Object();
    var hArr = new Array();
    var hObj = new Object();

    var bSearchDateInfo = $("#selSearchDateInfo option:selected").val();    // 날짜 조회 조건 선택
    var bSelSearchInfo = $("#selSearchInfo option:selected").val();    // 고객 조회 조건 선택
    var bTxtSearchInfo = $("#txtSearchInfo").val().trim();             // 고객 조회 조건 값
    if (bSelSearchInfo == "MDN") {    // 전화번호 특수문자 지우고 숫자만 뽑아내기
        bTxtSearchInfo = bTxtSearchInfo.replace(/[^0-9]/g, "");
    }

    // 헤더
    hObj.type = "01";
    hArr.push(hObj);

    //바디
    var bArr = new Array();
    var bObj = new Object();

    bObj.lopendt_0 = lopendt_0;
    bObj.lopendt_1 = lopendt_1;
    bObj.bSearchDateInfo = bSearchDateInfo;
    bObj.bSelSearchInfo = bSelSearchInfo;
    bObj.bTxtSearchInfo = bTxtSearchInfo;

    bArr.push(bObj);

    totObj.header = hArr;
    totObj.body = bArr;

    $.ajax({
        method: "post",
        url: targetUrl,
        data: JSON.stringify(totObj), //Array를 JSON string형태로 변환
        dataType: "json",
        timeout: 300000,
        beforeSend: function () {
            //로딩 창 출력
            fnLoading("#ld-ml0", "#divSpread_0");
            document.getElementById("btnOpenCount").setAttribute("disabled", "disabled");
        },
        success: function (data) {
            document.getElementById("btnOpenCount").removeAttribute("disabled");

            //로딩 창 숨김
            $('#ld-ml0').hide();
            if (data.DATA.length == 0) {                //리턴 데이터 없을 때

                //검색결과없음 테이블 출력
                $('#tbProd_0').show();
                alert('검색결과가 없습니다.');
                return;
            }
            //검색결과없음 테이블 숨김
            $('#tbProd_0').hide();


            //컬럼 생성
            var column = [];
            column.push({ caption: "계약 번호", dataField: "CONNO", alignment: "center" });
            column.push({ caption: "서비스 계약 번호", dataField: "SVCCNTRNO", alignment: "center" });
            column.push({ caption: "고객 번호", dataField: "CLNO", alignment: "center" });
            column.push({ caption: "청구 계정 번호", dataField: "BLACC", alignment: "center" });
            column.push({ caption: "고객명", dataField: "CLNM", alignment: "center" });
            column.push({ caption: "전화 번호", dataField: "MDN", alignment: "center" });
            column.push({ caption: "계약상태", dataField: "CONSTSRSNCDNM", alignment: "center" });
            column.push({ caption: "대리점", dataField: "AGNM", alignment: "center" });
            column.push({ caption: "직원명", dataField: "BNM", alignment: "center" });
            

            column.push({ caption: "현재 요금제", dataField: "GDNM", alignment: "center" });
            column.push({ caption: "현재 요금제 금액", dataField: "TT_AMT", alignment: "center" });
            column.push({ caption: "개통당시 요금제", dataField: "GDNM_NAC", alignment: "center" });
            column.push({ caption: "개통당시 요금제 금액", dataField: "TT_AMT_NAC", alignment: "center" });

            column.push({ caption: "부가서비스 명", dataField: "RSVCNM", alignment: "center" });
            column.push({ caption: "할인 부가서비스 금액(부가세미포함)", dataField: "AMT", alignment: "center" });
            column.push({ caption: "할인 부가서비스 금액(부가세포함)", dataField: "AMT_VAT", alignment: "center" });
            column.push({ caption: "판매가", dataField: "SALESAMT", alignment: "center" });

            column.push({ caption: "부가서비스 할인기간", dataField: "PERIOD", alignment: "center" });
            column.push({ caption: "개통일자", dataField: "LOPENDT", alignment: "center" });
            column.push({ caption: "적용일시", dataField: "EFFECTIVE_DATE", alignment: "center" });
            column.push({ caption: "만료일시", dataField: "EXPIRATION_DATE", alignment: "center" });
            column.push({ caption: "할인시작일", dataField: "STARTDT", alignment: "center" });
            column.push({ caption: "할인종료일", dataField: "ENDDT", alignment: "center" });
            column.push({ caption: "요금제 변경시 자동해지 여부", dataField: "APD_INFO_CHR_SBST5", alignment: "center" });
            //column.push({ caption: "처리자 ID", dataField: "PROC_ID", alignment: "center" });
            column.push({ caption: "등록일자", dataField: "ENTDT", alignment: "center" });
            column.push({ caption: "등록시간", dataField: "ENTTM", alignment: "center" });
            column.push({ caption: "등록자", dataField: "ENTID", alignment: "center" });

            //시트 출력
            $("#divSheet_0").show();
            dataGrid_0 = $("#divSheet_0").dxDataGrid({
                //바인딩
                dataSource: data.DATA,
                columns: column,
                //검색필터
                filterRow: {
                    visible: true
                },
                //헤더필터
                headerFilter: {
                    visible: true
                },
                remoteOperations: true,
                scrolling: {
                    mode: "virtual",
                    rowRenderingMode: "virtual",
                    showScrollbar: "always",
                    preloadEnabled: true,
                    renderAsync: true,
                    useNative: true
                },
                paging: {
                    enabled: false
                },

                //width 자동설정
                columnAutoWidth: true,

                //(6)테두리
                showBorders: true,                  //테두리 표시
                showColumnLines: true,              //세로줄 표시
                showRowLines: true,                 //가로줄 표시    
                rowAlternationEnabled: false,       //행 색깔 번갈아 가면서 나옴

                //(8)컬럼 크기 마우스로 수정 가능
                allowColumnResizing: true,
                columnResizingMode: "nextColumn",
                virtualModeEnabled: true,

                export: {
                    enabled: true,
                },
                onExporting: function (e) {

                    excelDownGrid = dataGrid_0;
                    excelDownData = data.DATA;
                    excelDownName = "KT 할인부가서비스 가입현황.xlsx"; //엑셀다운로드명
                    excelDownCondition = "기간 : " + lopendt_0 + "~" + lopendt_1 + "/고객조회 : " + $("#selCustInfo option:selected").text() + "=" + bTxtSearchInfo;
                    fnOpenModal("divExcelReasonModal");
                    e.cancel = true;
                }
            }).dxDataGrid("instance");
        },
        error: function (data, status, err) {
            document.getElementById("btnOpenCount").removeAttribute("disabled");
            alert("서버와의 통신이 실패했습니다.");
            //검색결과없음 테이블 출력
            $('#tbProd_0').show();
            $('#ld-ml0').hide();
        }
    });
}