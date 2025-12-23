<%@ Page Title="" Language="C#"
MasterPageFile="~/common/masterpage/masterpage2.Master" AutoEventWireup="true"
CodeBehind="daou_log.aspx.cs" Inherits="MvnoAdminWeb.view.customer.daou_log" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
  <script src="/common/js/customer/daou_log.js" type="text/javascript"></script>
  <script
    src="/common/js/spread/gc.spread.excelio.11.0.0.min.js"
    type="text/javascript"
  ></script>
  <script src="/common/js/spread/FileSaver.js" type="text/javascript"></script>
</asp:Content>
<asp:Content
  ID="Content2"
  ContentPlaceHolderID="ContentPlaceHolder1"
  runat="server"
>
  <div class="divBody">
    <div class="title">신용카드 본인 인증내역 조회</div>
    <div>
      <div class="sm-title">본인 정보</div>
      <hr />
      <div class="divSearch">
        <table class="tb-style-4">
          <tr>
            <td>본인인증날짜</td>
            <td colspan="3">
              <asp:DropDownList
                ID="selYear_0"
                runat="server"
              ></asp:DropDownList>
              년
              <asp:DropDownList
                ID="selMonth_0"
                runat="server"
              ></asp:DropDownList>
              월
              <select id="selDay_0"></select>
              일 ~
              <asp:DropDownList
                ID="selYear_1"
                runat="server"
              ></asp:DropDownList>
              년
              <asp:DropDownList
                ID="selMonth_1"
                runat="server"
              ></asp:DropDownList>
              월
              <select id="selDay_1"></select>
              일
            </td>
            <td>결과</td>
            <td colspan="3">
              <select id="result" style="width: 150px">
                <option value="">전체</option>
                <option value="Y">성공</option>
                <option value="N">실패</option>
              </select>
            </td>
          </tr>
        </table>
        <div class="divSearchBtn">
          <input
            type="button"
            value="조회"
            class="ml-button-8"
            onclick="fnDaouLog()"
          />
        </div>
      </div>

      <div>
        <div style="text-align: right; padding-right: 11px">
          <div id="divExcel1" runat="server">
            <img
              src="/common/image/icon/excel.png"
              width="20"
              height="20"
              style="cursor: pointer"
              onclick="fnExcelDown('0')"
            />
          </div>
        </div>
        <div id="divSpread_0">
          <div id="ld-ml0" class="mloader">
            <div class="masterkey_blink">LOADING...</div>
          </div>
          <table id="tbProd_0" class="tb-style-2">
            <tr>
              <td>조회된 내역이 없습니다.</td>
            </tr>
          </table>
          <div id="divSheet_0"></div>
        </div>
      </div>
    </div>
  </div>
</asp:Content>
