var wordFont = " 맑은 고딕";
var spread_0 = "";

$(function () {
    $('#divSheet_0').hide();
    $('#ld-ml0').hide();

    //첫 화면에서 날짜는 현재 날짜로 초기화
    $("#ContentPlaceHolder1_selMonth_0").val(new Date().getMonth() + 1);
    $("#ContentPlaceHolder1_selMonth_1").val(new Date().getMonth() + 1);

    //날짜 select box 초기화. (0 : sel~_0 , 1: sel~_1)
    fnCreateSelDay(0);
    fnCreateSelDay(1);

    $("#selDay_0").val(new Date().getDate());
    $("#selDay_1").val(new Date().getDate());

});

//카드 본인인증 조회
function fnDaouLog() {
    try {

        //시트초기화
        $("#divSheet_0").empty();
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

        var startdt = year_0 + (month_0 >= 10 ? "" + month_0 : "0" + month_0) + (day_0 >= 10 ? "" + day_0 : "0" + day_0); //시작일자
        var enddt = year_1 + (month_1 >= 10 ? "" + month_1 : "0" + month_1) + (day_1 >= 10 ? "" + day_1 : "0" + day_1); //종료일자
        var result = $("#result").val(); //성공여부

        var totObj = new Object();
        var hArr = new Array();
        var hObj = new Object();
        hObj.type = "01";

        hArr.push(hObj);

        var bArr = new Array();
        var bObj = new Object();
       

        bObj.startdt = startdt; // 시작일자
        bObj.enddt = enddt; // 종료일자
        bObj.result = result; //성공여부

        bArr.push(bObj);

        totObj.header = hArr;
        totObj.body = bArr;

        console.log(JSON.stringify(totObj));

        var targetUrl = "/common/component/customer/AjaxDaou_log.aspx";

        $.ajax({
            method: "post",
            url: targetUrl,
            data: JSON.stringify(totObj), //Array를 JSON string형태로 변환
            dataType: "json",
            beforeSend: function () {
                //로딩 창 출력
                fnLoading("#ld-ml0", "#divSpread_0");
            },
            success: function (data) {

                var returnData = data;

                //console.log(data[0]);
                //로딩 창 숨김
                $('#ld-ml0').hide();
                if (data[0] == null) {
                    //리턴 데이터 없을 때
                    //검색결과없음 테이블 출력
                    $('#tbProd_0').show();
                    alert('검색결과가 없습니다.');
                    return;
                }

                //검색결과없음 테이블 숨김
                $('#tbProd_0').hide();
                //시트 출력

                $("#divSheet_0").show();
                $("#divSheet_0").css("min-height", "600px");

                spread_0 = new GC.Spread.Sheets.Workbook($('#divSheet_0')[0], { sheetCount: 1 }); // 스프레드 카운터는 1로 초기화 되고 Spread '#divSheet_0' id로 div에 추가 된다.
                spread_0.options.newTabVisible = false; // 탭 스트립을 표시할 지 여부를 제어 false니까 안함

                // spread에서 0번째 sheet 인자를 얻음
                var sheet_0 = spread_0.getSheet(0);
                //sheet_0.options.isProtected = true; //시트를 편집 불가상태로 변경


                // 시트 이름 바꾸기
                sheet_0.name("신용카드 본인인증 내역 조회");

                //시트에 data 바인딩하기 위해 세팅
                //sheet_0.setDataSource(data[1]); // 1번째부터 값을 뿌릴거 
                sheet_0.setDataSource(data); // 1번째부터 값을 뿌릴거 


                var infos = [
                       { name: "SEQ", displayName: "순번", size: 60 },
                       { name: "NAME", displayName: "이름", size: 120 },
                       { name: "RESULT", displayName: "본인인증성공여부", size: 120 },
                       { name: "ERRORMSG", displayName: "결과메시지", size: 120 },
                       { name: "ENTDTM", displayName: "전산등록일시", size: 200 },
                       { name: "DAOUTRX", displayName: "다우거래번호", size: 200 },
                       { name: "BIRTHDAY", displayName: "생년월일", size: 100 },
                       { name: "SEX", displayName: "성별", size: 60 },
                       { name: "FRNR", displayName: "내/외국인정보", size: 100 },
                       { name: "DI", displayName: "DI", size: 400 },
                       { name: "CI", displayName: "CI", size: 400 }
                ];

                sheet_0.bindColumns(infos); //setDataSource에 세팅된 값(data)을 colums형식으로 셀에 바인딩

                //title 컬럼들 가운데 정렬/ 가로, 세로
                sheet_0.options.hAlign = GC.Spread.Sheets.HorizontalAlign.center;
                sheet_0.options.vAlign = GC.Spread.Sheets.VerticalAlign.center;
                var colStyle = new GC.Spread.Sheets.Style();
                var cellStyle = new GC.Spread.Sheets.Style();
                colStyle.font = "12px " + wordFont;
                sheet_0.setDefaultStyle(colStyle, GC.Spread.Sheets.SheetArea.colHeader);
                sheet_0.setDefaultStyle(colStyle, GC.Spread.Sheets.SheetArea.rowHeader);

                cellStyle.foreColor = "Black";
                cellStyle.font = "11px " + wordFont;
                sheet_0.setDefaultStyle(cellStyle, GC.Spread.Sheets.SheetArea.viewport);

                //가운데 정렬
                sheet_0.getRange(-1, 0, -1, 16).hAlign(GC.Spread.Sheets.HorizontalAlign.center);

                //필터
                sheet_0.rowFilter(new GC.Spread.Sheets.Filter.HideRowFilter(new GC.Spread.Sheets.Range(0, 0, data.length, infos.length)));

                //테두리
                sheet_0.getRange(0, 0, data.length, infos.length + 1).setBorder(new GC.Spread.Sheets.LineBorder("grey", GC.Spread.Sheets.LineStyle.thin), { all: true });

                //클릭 이벤트
                sheet_0.bind(GC.Spread.Sheets.Events.CellClick, function (sender, args) {
                    if (args.sheetArea === GC.Spread.Sheets.SheetArea.viewport) {

                        var maxCol = sheet_0.getColumnCount(); //column갯수를 얻어옴
                        var row = args.row; // 클릭한 개수
                        sheet_0.setSelection(row, 0, 1, maxCol); // 전체 클릭하게

                    }
                }); //Click Event End
            },
            error: function (data, status, err) {
                returnData = "서버와의 통신이 실패했습니다.";
                //alert(returnData);
                //검색결과없음 테이블 출력
                $('#tbProd_0').show();
                $('#ld-ml0').hide();
            }
        });


    }
    catch (e) {
        var returnData;
        returnData = "서버와의 통신이 실패했습니다.";
        alert(returnData);
    }


}

//엑셀 다운로드
function fnExcelDown(tabType) {
    var spread, fileName;

    switch (tabType) {
        case "0":
            spread = spread_0;
            fileName = "신용카드 본인인증 내역 다운로드";
            break;
    }

    if (!confirm(fileName + "를 다운로드 하시겠습니까?")) {
        return;
    }

    if (fileName.substr(-5, 5) !== '.xlsx') {
        fileName += '.xlsx';
    }
    var sheet = spread.getSheet(0);
    sheet.options.isProtected = false; //시트를 편집 가능상태로 변경

    //var json = spread.toJSON({ includeBindingSource: true });
    var json = spread.toJSON({
        includeBindingSource: true,
        ignoreFormula: true,
        //ignoreStyle: true,
        //rowHeadersAsFrozenColumns: true,
        columnHeadersAsFrozenRows: true
    });

    var excelIo = new GC.Spread.Excel.IO();
    // here is excel IO API
    excelIo.save(json, function (blob) {
        saveAs(blob, fileName);
        spread.getSheet(0).options.isProtected = true; //시트를 편집 불가상태로 변경
    }, function (e) {
        // process error
        spread.getSheet(0).options.isProtected = true; //시트를 편집 불가상태로 변경
    });
}