using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class CreateResponse
    {

        public string Errcode { get; set; }
        public string Errmsg { get; set; }
        public ProcessCreateOutput Result { get; set; }
    }
}