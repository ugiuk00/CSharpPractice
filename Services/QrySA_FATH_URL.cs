using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using MvnoAdminEntity;

namespace MvnoAdminCom
{
    public class QrySA_FATH_URL
    {
        SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["ConnectionStrings7"].ConnectionString);
        private SqlDataReader rd = null;
        #region SELECT
        #region FS8 안면인증 URL신청 오더넘버 조회
        public SqlDataReader selAA01()
        {
            try
            {
                string sSql = " SELECT MAX(fathordno) AS fathordno FROM SA_FATH_URL WHERE ENTDT='" + DateTime.Now.ToString("yyyyMMdd") + "' ";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
        #region FS8 안면인증 URL 요청 (안면인증 url 요청 이후 SOAP 응답 여부 확인)
        public SqlDataReader selAA02(EntSA_FATH_URL entFS8)
        {
            try
            {
                string sSql = " SELECT fs8ResCode, fs8ResRst, fs8ResCont, urlAdr, fathTransacId, resltCd, resltSbst FROM SA_FATH_URL WHERE fathordno='" + entFS8.fathordno + "' and fs8ResCode IS NOT NULL";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
        #region FS9 안면인증 트랜젝션아이디로 조회
        public SqlDataReader selAA03(EntSA_FATH_URL entFS9)
        {
            try
            {
                string sSql = " SELECT COUNT(*) AS COUNT FROM SA_FATH_URL WHERE fathTransacId ='" + entFS9.fathTransacId + "' AND fathOrdNo = '" + entFS9.fathordno + "' ";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();
                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
        #region FS9 안면인증 진행상태조회 masterStatus 상태조회
        public SqlDataReader selAA04(EntSA_FATH_URL entFS9)
        {
            try
            {
                string sSql = " SELECT masterStatus FROM SA_FATH_URL WHERE fathTransacId ='" + entFS9.fathTransacId + "' ";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
        #region FS9 안면인증 신청내역 조회 
        public SqlDataReader selAA05(EntSA_FATH_URL entFS9)
        {
            try
            {
                string sSql = " SELECT * FROM SA_FATH_URL WHERE fathTransacId='" + entFS9.fathTransacId + "' ";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region FS9 안면인증 내역조회 요청 (SOAP 응답 여부 확인)
        public SqlDataReader selAA06(EntSA_FATH_URL entFS9)
        {
            try
            {
                string sSql = " SELECT * FROM SA_FATH_URL WHERE fathTransacId='" + entFS9.fathTransacId + "' and fs9ResCode IS NOT NULL";
                SqlCommand cmd = new SqlCommand();
                cmd.Connection = con;
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion
        #endregion
        #region 안면인증 기간별 요청 조회
        public SqlDataReader selAA07(string sStartDate, string sEndDate)
        {
            string sSql = string.Empty;

            try
            {
                sSql += " SELECT FATHORDERNO, ORGID, CPNTID, ONLINEOFFLNDIVCD, SMSRCVTELNO, FATHSBSCDIVCD, RETVCDVAL, URLADR, FATHTRANSACID, RESLTCD, ";
                sSql += " FATHURLADR, FATHURLRQTDT, MASTERSTATUS, FS8RESCODE, FS8_GLOBALNUMBER, ENTDT, ENTTM";
                sSql += " FROM SA_FATH_URL";
                sSql += " WHERE ENTDT BETWEEN '" + sStartDate + "' AND '" + sEndDate + "'";

                SqlCommand cmd = new SqlCommand();
                cmd.CommandText = sSql;
                con.Open();

                rd = cmd.ExecuteReader();
                return rd;
            }
            catch(Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region INSERT
        #region instAA01 고객안면인증 URL 요청
        public string instAA01(EntSA_FATH_URL entFS8)
        {
            string sSql = string.Empty;

            try
            {
                sSql += " INSERT INTO SA_FATH_URL (                    ";
                sSql += "  fathordno                                ";
                sSql += "  , orgId                                    ";
                sSql += "  , cpntId                                    ";
                sSql += "  , onlineOfflnDivCd                                   ";
                sSql += "  , smsRcvTelNo                            ";
                sSql += "  , fathSbscDivCd                            ";
                sSql += "  , photoAthnNcstYn                                   ";
                sSql += "  , scanTypeCd                                   ";
                sSql += "  , photoAthnTxnSeq                                   ";
                sSql += "  , frmpapId                                   ";
                sSql += "  , retvCdVal                                   ";
                sSql += "  , photoAthnRqtDivCd                                   ";
                sSql += "  , photoAthnIndvDivCd                                   ";
                sSql += "  , photoAthnSvcDivCd                                   ";
                sSql += "  , photoAthnSbscChCd                                   ";
                sSql += "  , photoAthnSbscDivCd                                   ";
                sSql += "  , photoAthnRetvPotimCd                                   ";
                sSql += "  , photoAthnAgreeDivYn                                   ";
                sSql += "  , photoAthnConnIpadr                                  ";
                sSql += "  , photoAthnAgncyId                                   ";
                sSql += "  , photoAthnRetvPrsnId                                   ";
                sSql += "  , photoAthnAgncyNm                                   ";
                sSql += "  , photoAthnSalerCd                                   ";
                sSql += "  , entdt                                   ";
                sSql += "  , enttm                                   ";
                sSql += "  , entid                                   ";
                sSql += "  , masterStatus                                   ";
                sSql += " ) values (                                ";
                sSql += " '" + entFS8.fathordno + "'            ";
                sSql += " ,'" + entFS8.orgId + "'                ";
                sSql += " ,'" + entFS8.cpntId + "'               ";
                sSql += " ,'" + entFS8.onlineOfflnDivCd + "'               ";
                sSql += " ,'" + entFS8.smsRcvTelNo + "'            ";
                sSql += " ,'" + entFS8.fathSbscDivCd + "'                ";
                sSql += " ,'" + entFS8.photoAthnNcstYn + "'                ";
                sSql += " ,'" + entFS8.scanTypeCd + "'                ";
                sSql += " ,'" + entFS8.photoAthnTxnSeq + "'               ";
                sSql += " ,'" + entFS8.frmpapId + "'               ";
                sSql += " ,'" + entFS8.retvCdVal + "'            ";
                sSql += " ,'" + entFS8.photoAthnRqtDivCd + "'                ";
                sSql += " ,'" + entFS8.photoAthnIndvDivCd + "'               ";
                sSql += " ,'" + entFS8.photoAthnSvcDivCd + "'               ";
                sSql += " ,'" + entFS8.photoAthnSbscChCd + "'            ";
                sSql += " ,'" + entFS8.photoAthnSbscDivCd + "'                ";
                sSql += " ,'" + entFS8.photoAthnRetvPotimCd + "'               ";
                sSql += " ,'" + entFS8.photoAthnAgreeDivYn + "'               ";
                sSql += " ,'" + entFS8.photoAthnConnIpadr + "'               ";
                sSql += " ,'" + entFS8.photoAthnAgncyId + "'               ";
                sSql += " ,'" + entFS8.photoAthnRetvPrsnId + "'               ";
                sSql += " ,'" + entFS8.photoAthnAgncyNm + "'            ";
                sSql += " ,'" + entFS8.photoAthnSalerCd + "'                ";
                sSql += " ,'" + DateTime.Now.ToString("yyyyMMdd") + "'               ";
                sSql += " ,'" + DateTime.Now.ToString("HHmmss") + "'               ";
                sSql += " ,'SYS'                      ";
                sSql += " ,'FS50'  )                          ";


                SqlCommand cmd = new SqlCommand(sSql, con);
                con.Open();
                cmd.ExecuteReader();

                con.Close();
                return "1";
            }
            catch (Exception ex)
            {
                LogManager.ErrorMessageLog("QrySA_FS8 instAA01 오류 sql : " + sSql);
                LogManager.ErrorMessageLog("QrySA_FS8 instAA01 오류 : " + ex.ToString());
                throw ex;
            }
        }
        #endregion
        #region updAA01 고객안면인증 신청내역조회
        public string updAA02(EntSA_FATH_URL entFS9)
        {
            string sSql = string.Empty;

            try
            {
                sSql += " UPDATE SA_FATH_URL SET ";
                sSql += " masterStatus = 'FS55' ";
                sSql += " , retvDivCd = '" + entFS9.retvDivCd + "' ";
                sSql += " , fs9_globalNumber = null ";
                sSql += " , fs9ReqXml = null ";
                sSql += " , fs9ResXml = null ";
                sSql += " , fs9ResRst = null ";
                sSql += " , fs9ResCode = null ";
                sSql += " , fs9ResCont = null ";
                sSql += " WHERE fathTransacId = '" + entFS9.fathTransacId + "'        ";



                SqlCommand cmd = new SqlCommand(sSql, con);
                con.Open();
                cmd.ExecuteReader();

                con.Close();
                return "1";
            }
            catch (Exception ex)
            {
                LogManager.ErrorMessageLog("QrySA_FS9 updAA01 오류 sql : " + sSql);
                LogManager.ErrorMessageLog("QrySA_FS9 updAA01 오류 : " + ex.ToString());
                throw ex;
            }
        }
        #endregion
        #endregion

        #region CLOSE
        public void ConClose()
        {
            if (con != null && con.State == ConnectionState.Open)
            {
                con.Close();
            }

            if (rd != null && !rd.IsClosed)
            {
                rd.Close();
            }
        }
        #endregion
    }
}
