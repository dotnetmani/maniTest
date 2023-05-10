using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace TOMS.Models
{
    public class CustomAuth : AuthorizeAttribute
    {
        public override void OnAuthorization(AuthorizationContext filterContext)
        {
            //Write custom code here
            base.OnAuthorization(filterContext);
        }
    }
}