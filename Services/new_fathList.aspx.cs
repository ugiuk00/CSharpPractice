using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace MvnoAdminWeb.view.open
{
    public partial class fathList_kt : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            #region Login 유무 체크
            //세션에 ID 값 없을 시 LOGIN 페이지로 이동
            BasePage bPage = new BasePage();
            bPage.CheckLogin();
            #endregion

            ItemSetting();

            var reader = new StreamReader(Request.InputStream);
            string json = reader.ReadToEnd(); //Json 형식의 데이터 읽기
            JObject jRtnObj = JObject.Parse(json); //object로 데이터 왔을 때 

            JArray jHArr = JArray.Parse(jRtnObj["header"].ToString());
            string sType = jHArr[0]["type"].ToString();

            switch (sType)
            {
                case "01":
                    getFathInfo(json);
                    break;
            }
        }

        private void ItemSetting()
{
    try {
        int currentYear = DateTime.Now.Year;
        // 연도 세팅
        for (int i = 2024; i <= currentYear; i++) {
            selYear_0.Items.Add(new ListItem(i.ToString(), i.ToString()));
            selYear_1.Items.Add(new ListItem(i.ToString(), i.ToString()));
        }
        selYear_0.SelectedValue = currentYear.ToString();
        selYear_1.SelectedValue = currentYear.ToString();

        // 월 세팅
        for (int i = 1; i <= 12; i++) {
            string m = i.ToString().PadLeft(2, '0');
            selMonth_0.Items.Add(new ListItem(m, i.ToString()));
            selMonth_1.Items.Add(new ListItem(m, i.ToString()));
        }
        selMonth_0.SelectedValue = DateTime.Now.Month.ToString();
        selMonth_1.SelectedValue = DateTime.Now.Month.ToString();
    } catch (Exception ex) { LogManager.ErrorMessageLog(ex.ToString()); }
}
       
        private void getFathInfo(String json)
        {
            JArray jArr = new JArray();
            JObject jObj = new JObject();

            try
            {
                jRtnObj = JObject.Parse(json);
                jBArr = JArray.Parse(jRtnObj["body"].ToString());

                string sStartDate = jBArr[0]["startDate"].ToString();
                string sEndDate = jBArr[0]["endDate"].ToString();

                //유효성 검사 - IsNullOrEmpty 확인
                if (string.IsNullOrEmpty(sStartDate) || string.IsNullOrEmpty(sEndDate))
                {
                    jObj = new JObject();
                    jObj.Add("RESULT", "N");
                    jObj.Add("RESULTMSG", "날짜를 선택해주세요.");
                    Response.Write(jObj.ToString());
                    return;
                }

                //유효성 검사 - 시작일 > 종료일
                if (int.Parse(sStartDate) > int.Parse(sEndDate))
                {
                    jObj = new JObject();
                    jObj.Add("RESULT", "N");
                    jObj.Add("RESULTMSG", "조회 시작일이 종료일을 넘었습니다. 다시 조회기간을 선택하여 주십시오.");
                    Response.Write(jObj.ToString());
                    return;
                }

                string sFathOrdNo = string.Empty;
                string sOrgId = string.Empty;
                string sCpntId = string.Empty;
                string sOnlineOfflineDivCd = string.Empty;
                string sSmsRcvTelNo = string.Empty;
                string sFathSbscDivCd = string.Empty;
                string sRetvCdVal = string.Empty;
                string sUrlAdr = string.Empty;
                string sFathTransacId = string.Empty;
                string sResltCd = string.Empty;
                string sFathUrlAdr = string.Empty;
                string sFathUrlRqDt = string.Empty;
                string sMasterStatus = string.Empty;
                string sFs8ResltCd = string.Empty;
                string sFs8GlobalNo = string.Empty;
                string sEntdt = string.Empty;
                string sEntTm = string.Empty;

                QrySA_FATH_URL SAFATHURL = new QrySA_FATH_URL();
                SqlDataReader rd = SAFATHURL.selAA07(sStartDate, sEndDate);
                while (rd.Read())
                {

                    sFathOrdNo = rd["FATHORDERNO"].ToString();
                    sOrgId = rd["ORGID"].ToString();
                    sCpntId = rd["CPNTID"].ToString();
                    sOnlineOfflineDivCd = rd["ONLINEOFFLNDIVCD"].ToString();
                    sSmsRcvTelNo = rd["SMSRCVTELNO"].ToString();
                    sFathSbscDivCd = rd["FATHSBSCDIVCD"].ToString();
                    sRetvCdVal = rd["RETVCDVAL"].ToString();
                    sUrlAdr = rd["URLADR"].ToString();
                    sFathTransacId = rd["FATHTRANSACID"].ToString();
                    sResltCd = rd["RESLTCD"].ToString();
                    sFathUrlAdr = rd["FATHURLADR"].ToString();
                    sFathUrlRqDt = rd["FATHURLRQTDT"].ToString();
                    sMasterStatus = rd["MASTERSTATUS"].ToString();
                    sFs8ResltCd = rd["FS8RESCODE"].ToString();
                    sFs8GlobalNo = rd["FS8_GLOBALNUMBER"].ToString();
                    sEntdt = rd["ENTDT"].ToString();
                    sEntTm = rd["ENTTM"].ToString();

                    jObj = new JObject();
                    jObj.Add("FATHORDERNO", sFathOrdNo);
                    jObj.Add("ORGID", sOrgId);
                    jObj.Add("CPNTID", sCpntId);
                    jObj.Add("ONLINEOFFLNDIVCD", sOnlineOfflineDivCd);
                    jObj.Add("SMSRCVTELNO", sSmsRcvTelNo);
                    jObj.Add("FATHSBSCDIVCD", sFathSbscDivCd);
                    jObj.Add("RETVCDVAL", sRetvCdVal);
                    jObj.Add("URLADR", sUrlAdr);
                    jObj.Add("FATHTRANSACID", sFathTransacId);
                    jObj.Add("RESLTCD", sResltCd);
                    jObj.Add("FATHURLADR", sFathUrlAdr);
                    jObj.Add("FATHURLRQTDT", sFathUrlRqDt);
                    jObj.Add("MASTERSTATUS", sMasterStatus);
                    jObj.Add("FS8RESCODE", sFs8ResltCd);
                    jObj.Add("FS8_GLOBALNUMBER", sFs8GlobalNo);
                    jObj.Add("ENTDT", sEntdt);
                    jObj.Add("ENTTM", sEntTm);

                    jArr.Add(jObj);


                }
                SAFATHURL.ConClose();
                if (!rd.IsClosed) { rd.Close(); }

                jObj = new JObject();
                jObj.Add("RESULT", "Y"); //Y,N
                jObj.Add("RESULTCD", "0000");
                jObj.Add("RESULTMSG", "안면인증 내역 조회 성공");
                jObj.Add("DATA", jArr);

                Response.Write(jArr.ToString());

            }
            catch (Exception ex)
            {
                LogManager.ErrorMessageLog(ex.ToString());

                jObj = new JObject();
                jObj.Add("RESULT", "N");
                jObj.Add("RESULTCD", "9999");
                jObj.Add("RESULTMSG", "서버와의 통신에 실패하였습니다.");
                jArr.Add(jObj);
                Response.Write(jArr.ToString());
                return;
            }
        }
    }
}

// fathList_kt.aspx.cs 중 주요 부분
private void ItemSetting()
{
    try {
        int currentYear = DateTime.Now.Year;
        // 연도 세팅
        for (int i = 2024; i <= currentYear; i++) {
            selYear_0.Items.Add(new ListItem(i.ToString(), i.ToString()));
            selYear_1.Items.Add(new ListItem(i.ToString(), i.ToString()));
        }
        selYear_0.SelectedValue = currentYear.ToString();
        selYear_1.SelectedValue = currentYear.ToString();

        // 월 세팅
        for (int i = 1; i <= 12; i++) {
            string m = i.ToString().PadLeft(2, '0');
            selMonth_0.Items.Add(new ListItem(m, i.ToString()));
            selMonth_1.Items.Add(new ListItem(m, i.ToString()));
        }
        selMonth_0.SelectedValue = DateTime.Now.Month.ToString();
        selMonth_1.SelectedValue = DateTime.Now.Month.ToString();
    } catch (Exception ex) { LogManager.ErrorMessageLog(ex.ToString()); }
}

private void getFathInfo(string json)
{
    JObject jRtnObj = JObject.Parse(json);
    JArray jBArr = JArray.Parse(jRtnObj["body"].ToString());
    string sStartDt = jBArr[0]["startdt"].ToString();
    string sEndDt = jBArr[0]["enddt"].ToString();

    QrySA_FATH_URL SAFATHURL = new QrySA_FATH_URL();
    JArray jDataArr = new JArray();

    try {
        SqlDataReader rd = SAFATHURL.selFathList(sStartDt, sEndDt);
        while (rd.Read()) {
            JObject jRow = new JObject();
            jRow.Add("TRANS_ID", rd["fathTransacId"].ToString());
            jRow.Add("RESULT_CD", rd["resltCd"].ToString());
            jRow.Add("URL", rd["urlAdr"].ToString());
            jRow.Add("REQ_DT", rd["fathUrlRqDt"].ToString());
            jRow.Add("STATUS", rd["masterStatus"].ToString());
            jRow.Add("ENT_DT", rd["entdt"].ToString() + " " + rd["enttm"].ToString());
            jDataArr.Add(jRow);
        }
        SAFATHURL.ConClose();

        // Ajaxkt_discount 방식의 리턴 규격 생성
        JObject jFinalResult = new JObject();
        jFinalResult.Add("RESULT", "Y");
        jFinalResult.Add("DATA", jDataArr);

        Response.Clear();
        Response.ContentType = "application/json";
        Response.Write(jFinalResult.ToString());
        Response.End();
    } catch (Exception ex) {
        Response.Write("{\"RESULT\":\"N\", \"DATA\":[]}");
        Response.End();
    }
}