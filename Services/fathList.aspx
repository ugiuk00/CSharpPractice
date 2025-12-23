<%@ Page Title="" Language="C#"
MasterPageFile="~/common/masterpage/masterpage2.Master" AutoEventWireup="true"
CodeBehind="fathList_kt.aspx.cs" Inherits="MvnoAdminWeb.view.open.fathList_kt"
%>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
  <script src="/common/js/open/fathList_kt.js"></script>
  <link href="/common/css/common.css" rel="stylesheet" />
</asp:Content>

<asp:Content
  ID="Content2"
  ContentPlaceHolderID="ContentPlaceHolder1"
  runat="server"
>
  <div class="divBody">
    <div class="title">안면인증 내역 확인</div>
    <div>
      <div class="divSearch">
        <table class="tb-style-4">
          <tr>
            <td>안면인증 수행일자</td>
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
          </tr>
        </table>
        <div class="divSearchBtn">
          <input
            type="button"
            value="조회"
            class="ml-button-8"
            onclick="getFathInfo()"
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
