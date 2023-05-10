using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using TOMS.Models;
using TOMS.Common;
using System.Data.Entity;
using System.Data.SqlClient;
using System.Globalization;

namespace WorkflowApp.Service
{
    public class WorkflowService
    {
        public static List<InboxEntry> FetchInboxByUid(string userId, string appId, Constants.REQUEST_STATUS_FLAGS statusFlag, string Type, string FromDate, string ToDate, string FilterColumn)
        {
            List<InboxEntry> inboxEntryList = null;
            inboxEntryList = fetchPIDAppList(userId, appId, false, statusFlag, Type, FromDate, ToDate, FilterColumn);
            return inboxEntryList;
        }

        

   
        private static void Validate(string applicationConnection, string AppName, string sqlQuery, string approvalApi, string appId)
        {
            if (String.IsNullOrEmpty(sqlQuery))
            {
                throw new Exception("SQL Query is not configured for application Id : " + appId);
            }

            if (String.IsNullOrEmpty(applicationConnection))
            {
                throw new Exception("Application Connection is not configured for application Id : " + appId);
            }

            if (String.IsNullOrEmpty(approvalApi))
            {
                throw new Exception("Application Approval API is not configured for application Id : " + appId);
            }

            if (String.IsNullOrEmpty(AppName))
            {
                throw new Exception("Application name is not configured for application Id : " + appId);
            }
        }

        private static string ToUpperFirstLetter(string source)
        {
            if (string.IsNullOrEmpty(source))
                return string.Empty;
            char[] letters = source.ToCharArray();
            char[] updatedLetters = new char[letters.Length];
            char previousChar = '-';
            for (int incr = 0; incr < letters.Length; incr++)
            {
                if (previousChar == ' ' || incr == 0)
                {
                    updatedLetters[incr] = char.ToUpper(letters[incr]);
                }
                else
                {
                    updatedLetters[incr] = char.ToLower(letters[incr]);
                }
                previousChar = letters[incr];
            }
            return new string(updatedLetters);
        }

        private static List<List<string>> FetchBulkAppResults(string functionName, string userId, string appCode, ref List<string> columnNames, string connectionString, string FromDate, string ToDate, string FilterColumn)
        {
            List<List<string>> bulkResults = null;
            List<string> pidList = null;
            // Fetch pidList from China service.....
            pidList = fetchChinaPIDsByUser(userId, appCode, Constants.REQUEST_STATUS_FLAGS.ACTIVE, FromDate, ToDate);

            if (pidList == null || pidList.Count == 0)
            {
                // throw Exception...
            }

            // Fetch data from procedure....                
            bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable(functionName, pidList, ref columnNames, connectionString, appCode, FilterColumn, FromDate, ToDate);

            return bulkResults;
        }


        private static List<InboxEntry> fetchPIDAppList(string userId, string appId, bool filterByApp, Constants.REQUEST_STATUS_FLAGS statusFlag, string Type, string FromDate, string ToDate, string FilterColumn)
        {
            List<InboxEntry> inboxEntryList = new List<InboxEntry>();

            // Simulator code for Inbox...
            // 1. Need to fetch the PID list from China
            List<string> childPidList = fetchChinaPIDsByUser(userId, appId, statusFlag, FromDate, ToDate);
            List<string> columnNameList = new List<string>();
            // Fetch application mapping 
            List<List<string>> bulkResults = null; 
            if (Type == "SINGLE")
            {
                bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable("FetchAppPIDMap_Single", childPidList, ref columnNameList, Constants.ConnectionString, appId, FilterColumn,FromDate, ToDate);
            }
            else if (Type == "BULK") 
            {
                bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable("FetchAppPIDMap_Bulk", childPidList, ref columnNameList, Constants.ConnectionString, appId, FilterColumn, FromDate, ToDate);
            }
            else if (Type == "WorkflowIndex")
            {
                bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable("FetchAppPIDMap_WorkflowIndex", childPidList, ref columnNameList, Constants.ConnectionString, appId, FilterColumn, FromDate, ToDate);
            }
            else if (Type == "OUTBOX") 
            {
                bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable("FetchAppPIDMapoutbox_Bulk", childPidList, ref columnNameList, Constants.ConnectionString, appId, FilterColumn, FromDate, ToDate);
            }
            else 
            {
                bulkResults = DatabaseCommon.executeProcedureWithPIDDataTable("FetchAppPIDMap_Bulk", childPidList, ref columnNameList, Constants.ConnectionString, appId, FilterColumn, FromDate, ToDate);
            }

            InboxEntry inboxEntry = null;

            if (bulkResults != null && bulkResults.Count > 0)
            {

                foreach (List<string> row in bulkResults)
                {
                    //Remove Duplicate PID
                    var chk = inboxEntryList.Where(d => d.PID == row[1]).ToList();
                    if (chk.Count == 0)
                    {
                        inboxEntry = new InboxEntry();

                        if (filterByApp)
                        {
                            if (String.IsNullOrEmpty(row[1]) == false && row[1] == appId)
                            {
                                inboxEntry.PPID = row[0]; // PID
                                inboxEntry.PID = row[1]; // PID
                                inboxEntry.AppCode = row[2];
                                inboxEntry.Status = row[3];
                                inboxEntry.Comments = row[4];
                                inboxEntry.StartDate = row[5];
                                inboxEntry.ApplicationName = row[6];
                                inboxEntryList.Add(inboxEntry);
                            }
                        }
                        else
                        {
                            inboxEntry.PPID = row[0]; // PID
                            inboxEntry.PID = row[1]; // PID
                            inboxEntry.AppCode = row[2];
                            inboxEntry.Status = row[3];
                            inboxEntry.Comments = row[4];
                            inboxEntry.StartDate = row[5];
                            inboxEntry.ApplicationName = row[6];
                            inboxEntryList.Add(inboxEntry);

                        }
                    }
                }
            }

            return inboxEntryList;
        }


        private static List<string> fetchChinaPIDsByUser(string userId, string appId, Constants.REQUEST_STATUS_FLAGS statusFlag, string FromDate, string ToDate)
        {
            List<string> pidList = new List<string>();
            // Fetching PID list from China service....
            System.Data.DataSet set = null;

            string strerror = string.Empty;
            try
            {
                TOMS.TeamplateFacade.TeamplateFacadeSoapClient soapClient = new TOMS.TeamplateFacade.TeamplateFacadeSoapClient();
                //int UserID = soapClient.GetUserID("RS0002354");
                int UserID = soapClient.GetUserID(userId);
                FromDate = Convert.ToDateTime(FromDate).ToString("yyyy-MM-dd");
                ToDate = Convert.ToDateTime(ToDate).ToString("yyyy-MM-dd");




                if (statusFlag == Constants.REQUEST_STATUS_FLAGS.ACTIVE)
                {
                    set = soapClient.GetTaskList(1, 1000000, "EN-US", "INDIAWORKFLOW", "APP_TODO", UserID, FromDate, ToDate);

                }
                if (statusFlag == Constants.REQUEST_STATUS_FLAGS.COMPLETED)
                {
                    set = soapClient.GetTaskList(1, 1000000, "EN-US", "INDIAWORKFLOW", "APP_FINISHED", UserID, FromDate, ToDate);
                }
                string value = null;   
                foreach (System.Data.DataRow dr in set.Tables[0].Rows)
                {
                    value = dr["pid"].ToString();
                    pidList.Add(value);
                }               
            }
            catch (Exception exception)
            {
            }

            // pidList.Add("17613821");
            // pidList.Add("17613950");


            //// Hardcoded currently.... for testing...
            //for (int i = 1; i < 14; i++)
            //{
            //    pidList.Add("PID_" + i);
            //}

            return pidList;
        }


        private static string fetchSubString(string inputString, string startString, string endString)
        {
            string parsedString = null;

            // Parse Format....
            int openIndex = inputString.IndexOf(startString.Trim());
            int closeIndex = inputString.IndexOf(endString.Trim());

            if (openIndex != -1 && closeIndex != -1)
            {
                parsedString = inputString.Substring(openIndex + startString.Length,
                                   closeIndex - (openIndex + startString.Length));
            }
            return parsedString;

        }

    }
}
