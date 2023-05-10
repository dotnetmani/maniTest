using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace TOMS.Controllers
{
    [Authorize] 
    public class BaseController : Controller
    {
        protected bool checkSession()
        {
            //if (!object.ReferenceEquals(Session["UserId"], null))// && !object.ReferenceEquals(Session["CompanyId"], null)
            //{
            //    return true;
            //}
            //else
            //    return false;
            return true;
        }

        protected JsonResult BuildJson(bool status, int statusCode, string message, object resultData)
        {
            return new JsonResult
            {
                Data = new { Status = status, StatusCode = statusCode, Message = message, result = resultData },
                ContentType = "application/json",
                JsonRequestBehavior = JsonRequestBehavior.AllowGet,
                MaxJsonLength = int.MaxValue
            };
        }

        protected JsonResult BuildJsonLarge(bool status, int statusCode, string message, object resultData)
        {
            return new JsonResult
            {
                Data = new { Status = status, StatusCode = statusCode, Message = message, result = resultData },
                ContentType = "application/json",
                JsonRequestBehavior = JsonRequestBehavior.AllowGet,
                MaxJsonLength=int.MaxValue
            };
        }
        public static JsonResult BuildJsonResult(bool status, int statusCode, string message, object resultData)
        {
            return new JsonResult
            {
                Data = new { Status = status, StatusCode = statusCode, Message = message, result = resultData },
                ContentType = "application/json",
                JsonRequestBehavior = JsonRequestBehavior.AllowGet,
                MaxJsonLength = int.MaxValue
            };
        }
        public virtual JsonResult BuidJsonResult(bool successIndicator, object resultData)
        {
            return new JsonResult
            {
                Data = new { success = successIndicator, result = resultData },
                ContentType = "application/json",
                JsonRequestBehavior = JsonRequestBehavior.AllowGet,
                MaxJsonLength = int.MaxValue
            };
        }
        public virtual JsonResult BuidJsonResult_CP(bool successIndicator, object resultData)
        {
            return new JsonResult
            {
                Data = new { success = resultData, result = successIndicator },
                ContentType = "application/json",
                JsonRequestBehavior = JsonRequestBehavior.AllowGet,
                MaxJsonLength = int.MaxValue
            };
        }

	}
}