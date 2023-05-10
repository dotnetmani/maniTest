using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;

namespace TOMS.Controllers
{
    public class ReportController : Controller
    {
        //
        // GET: /Report/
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
        public ActionResult RawPunchDetails()
        {
            return View();
        }
        public ActionResult ShiftMusterDetails()
        {
            return View();

        }
        public ActionResult AttendanceMusterDetails()
        {
            return View();

        }
        public ActionResult ShiftwiseAttendanceDetails()
        {
            return View();

        }
        public ActionResult PaidDaysDetails()
        {
            return View();

        }

    }
}
