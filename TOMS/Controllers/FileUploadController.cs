using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;
using System.Reflection;
using System.Configuration;
using System.IO;
using System.Net;

namespace TOMS.Controllers
{

    [AllowAnonymous]
    public class FileUploadController : BaseController
    {
        //
        // GET: /FileUpload/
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

        [HttpGet]
        public ActionResult UploadFile()
        {
            return View();
        }
        [HttpPost]
        public ActionResult UploadFile(HttpPostedFileBase file)
        {
            try
            {
                if (file.ContentLength > 0)
                {
                    string _FileName = Path.GetFileName(file.FileName);
                    string _path = Path.Combine(Server.MapPath("~/Content"), _FileName);
                    file.SaveAs(_path);
                }
                ViewBag.Message = "File Uploaded Successfully!!";
                return View();
            }
            catch
            {
                ViewBag.Message = "File upload failed!!";
                return View();
            }
        }

        public ActionResult GetDocumentList(string EmpID)
        {
            return BuidJsonResult(true, DocumentList(EmpID));
        }

        public string DocumentList(string EmpID)
        {
            string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<GridProperty> GridPropertyList = new List<GridProperty>();
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string HtmlCode = string.Empty;
            if (System.IO.Directory.Exists(DocPath + "\\" + EmpID))
            {
                HtmlCode = "<div> <div class='' style='font-size:large;padding-left: 5%;'>";
                string FileList = string.Empty;
                string[] filePaths = Directory.GetFiles(DocPath + "\\" + EmpID);
                string filetype = string.Empty;
                foreach (string str in filePaths)
                {
                    if (Path.GetExtension(str).ToLower() == ".jpg" || Path.GetExtension(str).ToLower() == ".pdf")
                    {
                        if (str.Contains("profile"))
                        {
                            filetype = "image";
                        }
                        else
                        {
                            filetype = "pdf";
                        }
                        FileList = FileList + "<div><a id='" + Path.GetFileName(str) + "' href='javascript:void(0)' class='Docfile col-md-5'> <i class='icon fa fa-file-" + filetype + "-o' aria-hidden='true'></i> <span class='fontClassName'>" + System.Globalization.CultureInfo.CurrentCulture.TextInfo.ToTitleCase(Path.GetFileName(str.Replace(EmpID + "_", ""))) + " </span></a><a id='" + Path.GetFileName(str) + "' href='#' class='DocDeletefile'> <i class='icon fa fa-remove' aria-hidden='true'></i></a></div>";
                    }
                }
                HtmlCode = HtmlCode + FileList + "</div></div>";
            }
            return HtmlCode;

        }

        public ActionResult DownloadProfileData(string EmpID, string FileId)
        {
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string fullPath = string.Empty;
            if (!String.IsNullOrEmpty(EmpID) && !String.IsNullOrEmpty(FileId))
            {
                Session["EmpID_Download"] = EmpID;
                Session["FileId_Download"] = FileId;

                fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            }
            else
            {
                EmpID = Session["EmpID_Download"].ToString();
                FileId = Session["FileId_Download"].ToString();
                fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            }
            return File(fullPath, FileId.Contains("Profile") ? System.Web.MimeMapping.GetMimeMapping(FileId) : "application/pdf", FileId);

        }

        public ActionResult RemoveProfileData(string EmpID, string FileId)
        {
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string fullPath = string.Empty;
            fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            if (System.IO.File.Exists(fullPath))
            {
                System.IO.File.Delete(fullPath);
            }
            return BuidJsonResult(true, "");

        }

        [HttpPost]
        public JsonResult DocumentUploadFile()//HttpPostedFileBase file
        {
            List<object> ret = new List<object>();
            jsonXlImport xlimport = new jsonXlImport();
            string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
            try
            {
                foreach (string file in Request.Files)
                {
                    var fileContent = Request.Files[file];
                    string EmpID = Request.Form[0];
                    string DocType = Request.Form[1];
                    if (fileContent != null && fileContent.ContentLength > 0)
                    {
                        if (DocType == "profile")
                        {
                            DocType = EmpID + "_" + DocType + ".jpg";
                        }
                        else
                        {
                            DocType = EmpID + "_" + DocType + ".pdf";
                        }
                        // get a stream
                        var stream = fileContent.InputStream;
                        // and optionally write the file to disk
                        var fileName = Path.GetFileName(file);
                        string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
                        var path = Path.Combine((DocPath + "\\" + EmpID), DocType);
                        if (!System.IO.Directory.Exists(Path.Combine(DocPath + "\\" + EmpID)))
                        {
                            System.IO.Directory.CreateDirectory(System.IO.Path.GetDirectoryName(path));
                        }
                        using (var fileStream = System.IO.File.Create(path))
                        {
                            stream.CopyTo(fileStream);
                        }

                        xlimport.fileName = fileName;
                        ret.Add(xlimport);
                    }
                }
            }
            catch (Exception ex)
            {

                string exss = ex.Message;
                Response.StatusCode = (int)HttpStatusCode.BadRequest;
                return Json("Upload failed");
            }
            return Json(ret);
        }

    }
}
