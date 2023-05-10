using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;

namespace TOMS.Controllers
{
    public class DashboardController : Controller
    {
        //
        // GET: /Dashboard/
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

    }
}
