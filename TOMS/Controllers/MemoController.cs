using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;

namespace TOMS.Controllers
{
    [AllowAnonymous] 
    public class MemoController : BaseController
    {
        //
        // GET: /Memo/
        protected override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            if (Session["UserID"] != null)
            {
                Users uc = new Users();
                uc.IsvalisUser(Session["UserID"].ToString(), Session.SessionID, Session["IP"].ToString());
                base.OnActionExecuting(filterContext);
            }
            else
            {
                filterContext.Result = RedirectToAction("Logout", "Authentication");
                base.OnActionExecuting(filterContext);
            }

        }
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult GeMemoMasterView(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetMemo_Details", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GeMemoTransferView(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("Get_TransferDetails", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult MemoRemoveData(string RowID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("MemoRemoveData", "RowID@" + RowID + "~ModifiedBy@" + Session["UserID"].ToString());

            return base.BuidJsonResult(true, "success");
        }


        public ActionResult EsignRemoveData(string RowID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("EsignRemoveData", "RowID@" + RowID + "~ModifiedBy@" + Session["UserID"].ToString());

            return base.BuidJsonResult(true, "success");
        }



        private bool IsIPAddress(string p)
        {
            throw new NotImplementedException();
        }
        public string GetClientIPAddr()
        {
            string result = String.Empty;
            result = Request.ServerVariables["HTTP_X_FORWARDED_FOR"];
            if (result != null && result != String.Empty)
            {

                if (result.IndexOf(".") == -1)
                    result = null;
                else
                {
                    if (result.IndexOf(",") != -1)
                    {

                        result = result.Replace(" ", "").Replace("'", "");
                        string[] tmpIpArr = result.Split(",;".ToCharArray());
                        for (int i = 0; i < tmpIpArr.Length; i++)
                        {
                            if (IsIPAddress(tmpIpArr[i]))
                            {
                                return tmpIpArr[i];
                            }
                        }
                    }

                    else if (IsIPAddress(result))
                    {
                        return result;
                    }

                    else
                    {
                        result = null;
                    }
                }
            }
            if (result == null || result == String.Empty)
            {
                result = Request.ServerVariables["REMOTE_ADDR"];
            }
            if (result == null || result == String.Empty)
            {
                result = Request.UserHostAddress;
            }
            if (result == "::1")
            {
                result = "127.0.0.1";
            }
            return result;
        }

        //--------------------------Memo--------------
        public ActionResult GetMemoMaster()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonMemoDetails(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
            //--------------------------Memo--------------
        }


        public ActionResult GetWBSid(string ID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonWBSId(ID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
            //--------------------------WBSId--------------
        }



        //public ActionResult GetMemoBalance(string strvalue)
        //{
        //    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        //    string strJson = Masmodel.GetJsonMemoBalanceDetails(strvalue);
        //    return base.BuildJsonLarge(true, 200, "success", strJson);
        //    //--------------------------Memo--------------
        //}

        //public ActionResult GetBalanceMemoNumber()
        //{
        //    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        //    string strJson = Masmodel.GetJsonBalancMemoNumber(0);
        //    return base.BuildJsonLarge(true, 200, "success", strJson);
        //    //--------------------------Memo--------------
        //}

        //public ActionResult GetJsonBalanceMemoNumberList()
        //{
        //    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        //    List<TOS_Services.MemoDetails> BalanceMemoNumberList = Masmodel.GetJsonBalancMemoNumberList(0);
        //    string strJson = Masmodel.GetJsonBalancMemoNumber(0);
        //    return base.BuildJsonLarge(true, 200, "success", BalanceMemoNumberList);
        //    //--------------------------Memo--------------
        //}

        //--------------------Esign-----------------------------

        //public ActionResult GetEsignDetails(string Empid)
        //{
        //    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        //    List<object> retObj = new List<object>();
        //    DataTable dt = Masmodel.GetMasJsonData("GetEsign", Session["UserID"].ToString());
        //    MasterController mc = new MasterController();
        //    string strJson = mc.Convert_DT_Json(dt);
        //    retObj.Add(strJson);
        //    return base.BuildJsonLarge(true, 200, "success", retObj);


        //}





        //------------------------------------New Memo  WBSId Transfer--------------------------

        public JsonResult NewMemoTransfer(string Empid, string MenuId, string FromMemoNumber, string FromWBSid, string ToMemoNumber, string ToWBSId, string TransferAmount, string TransferNote)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                //string FormDatas = Lst[0].ToString();
                //string[] strValues = FormDatas.Split('~');
                // string Cols = "";
                Import imp = new Import();
                //try
                //{
                //    Lst.ForEach(d =>
                //    {
                //        Cols = d;
                //    });
                //}
                //catch (Exception ex)
                //{
                //    return base.BuildJson(false, 200, "Doesn't Match Import Columns : Dev Issue", ex.Message.ToString());
                //}

                //DataTable dt = imp.GetDTImport_MASTER("CheckImport_" + MenuId, "CD", userId, Cols, MASTBL);

                MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
                //string strJsonNew = Masmodel.GetJsonMemoTransfer(0);
                //return base.BuildJsonLarge(true, 200, "success", strJson);

                DataTable dt = null;//Masmodel.GetJsonNewMemoTransfer("CheckImport_" + MenuId, FromMemoNumber, FromWBSid, ToMemoNumber, ToWBSId, TransferAmount, TransferNote, userId);
                //changed
                //     DataTable dt = mas.GetData("SP_PendingPaydaysDetails_Select", "UserID@" + Session["UserID"].ToString() + "" + "Empid@" + empid + "" + "siteId@" + Convert.ToString(dataOMIS.siteId) + "~LabourCatId@" + Convert.ToString(dataOMIS.siteId) + "~ToDate@" + Todate);

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = "Success";
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

    }
}
