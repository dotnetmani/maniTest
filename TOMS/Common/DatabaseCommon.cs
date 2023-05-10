using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using Microsoft.SqlServer.Server;

namespace TOMS.Common
{
    public class DatabaseCommon
    {
        public static List<List<string>> fetchRawDbData(string sqlQuery, Dictionary<string, string> parameterKeyValue, ref List<string> columnNamesList, string connectionSettings)
        {
            List<List<string>> dataList = new List<List<string>>();
            using (SqlConnection connection = new SqlConnection(connectionSettings))
            {
                using (SqlCommand command = new SqlCommand(sqlQuery, connection))
                {
                    if (connection.State != ConnectionState.Open)
                        connection.Open();
                    command.CommandTimeout = 3600;
                    DatabaseCommon.populateSqlParameters(sqlQuery, command, parameterKeyValue);
                    SqlDataReader sqlDataReader = command.ExecuteReader();
                    int fieldCount = sqlDataReader.FieldCount;
                    bool coloumnNamesFlag = true;

                    while (sqlDataReader.Read())
                    {
                        List<string> recordList = new List<string>();
                        for (int ordinal = 0; ordinal < fieldCount; ++ordinal)
                        {
                            if (coloumnNamesFlag)
                            {
                                columnNamesList.Add(sqlDataReader.GetName(ordinal));
                            }

                            if (!sqlDataReader.IsDBNull(ordinal))
                                recordList.Add(sqlDataReader.GetString(ordinal));
                            else
                                recordList.Add("");
                        }
                        dataList.Add(recordList);
                        coloumnNamesFlag = false;
                    }
                    sqlDataReader.Close();
                }
                connection.Close();
            }
            return dataList;
        }

        public static List<List<string>> fetchRawDbDataWithBulkParams(string sqlQueryInitial, string sqlQueryTail, List<string> parameterValueList, string connectionSettings)
        {
            List<List<string>> dataList = new List<List<string>>();
            using (SqlConnection sqlConnection = new SqlConnection(connectionSettings))
            {
                using (SqlCommand sqlCommand = new SqlCommand())
                {
                    if (sqlConnection.State != ConnectionState.Open)
                        sqlConnection.Open();
                    sqlCommand.CommandTimeout = 3600;
                    sqlCommand.Connection = sqlConnection;
                    sqlCommand.CommandType = CommandType.Text;
                    List<string> paramList = new List<string>();
                    int num = 0;
                    foreach (string parameterValue in parameterValueList)
                    {
                        string parameterName = "@Key" + num;
                        sqlCommand.Parameters.AddWithValue(parameterName, parameterValue);
                        paramList.Add(parameterName);
                        ++num;
                    }
                    sqlCommand.CommandText = string.Format(sqlQueryInitial, string.Join(",", (IEnumerable<string>)paramList), sqlQueryTail);
                    SqlDataReader sqlDataReader = sqlCommand.ExecuteReader();
                    int fieldCount = sqlDataReader.FieldCount;
                    while (sqlDataReader.Read())
                    {
                        List<string> recordList = new List<string>();
                        for (int ordinal = 0; ordinal < fieldCount; ++ordinal)
                        {
                            if (!sqlDataReader.IsDBNull(ordinal))
                                recordList.Add(sqlDataReader.GetString(ordinal));
                            else
                                recordList.Add("");
                        }
                        dataList.Add(recordList);
                    }
                    sqlDataReader.Close();
                }
                sqlConnection.Close();
            }
            return dataList;
        }

        public static List<List<string>> fetchRawDbDataWithMixedParams(string sqlQueryInitial, string sqlQueryTail, Dictionary<string, string> parameterValueList, List<string> parameterBulkList, string connectionSettings)
        {
            List<List<string>> dataList = new List<List<string>>();
            using (SqlConnection sqlConnection = new SqlConnection(connectionSettings))
            {
                using (SqlCommand sqlCommand = new SqlCommand())
                {
                    if (sqlConnection.State != ConnectionState.Open)
                        sqlConnection.Open();
                    sqlCommand.CommandTimeout = 3600;
                    sqlCommand.Connection = sqlConnection;
                    sqlCommand.CommandType = CommandType.Text;

                    DatabaseCommon.populateSqlParameters(sqlQueryInitial, sqlCommand, parameterValueList);

                    List<string> paramList = new List<string>();
                    int num = 0;
                    foreach (string parameterValue in parameterBulkList)
                    {
                        string parameterName = "@Key" + num;
                        sqlCommand.Parameters.AddWithValue(parameterName, parameterValue);
                        paramList.Add(parameterName);
                        ++num;
                    }
                    sqlCommand.CommandText = string.Format(sqlQueryInitial, string.Join(",", (IEnumerable<string>)paramList), sqlQueryTail);
                    SqlDataReader sqlDataReader = sqlCommand.ExecuteReader();
                    int fieldCount = sqlDataReader.FieldCount;
                    while (sqlDataReader.Read())
                    {
                        List<string> recordList = new List<string>();
                        for (int ordinal = 0; ordinal < fieldCount; ++ordinal)
                        {
                            if (!sqlDataReader.IsDBNull(ordinal))
                                recordList.Add(sqlDataReader.GetString(ordinal));
                            else
                                recordList.Add("");
                        }
                        dataList.Add(recordList);
                    }
                    sqlDataReader.Close();
                }
                sqlConnection.Close();
            }
            return dataList;
        }


        private static void populateSqlParameters(string sqlQuery, SqlCommand command, Dictionary<string, string> parameterKeyValue)
        {
            if (parameterKeyValue == null)
                return;
            List<string> keyList = new List<string>((IEnumerable<string>)parameterKeyValue.Keys);
            string parameterValue = null;
            foreach (string key in keyList)
            {
                if (sqlQuery.IndexOf(key.Trim()) != -1)
                {
                    parameterKeyValue.TryGetValue(key, out parameterValue);
                    if (parameterValue != null)
                        command.Parameters.AddWithValue(key, parameterValue);
                }
            }
        }


        public static List<List<string>> executeProcedureWithCSVList(string procedureName, List<string> pidList, ref List<string> columnNamesList, string connectionSettings)
        {
            List<List<string>> dataList = new List<List<string>>();
            using (SqlConnection sqlConnection = new SqlConnection(connectionSettings))
            {
                using (SqlCommand sqlCommand = new SqlCommand())
                {
                    if (sqlConnection.State != ConnectionState.Open)
                        sqlConnection.Open();

                    sqlCommand.CommandTimeout = 3600;
                    sqlCommand.Connection = sqlConnection;
                    sqlCommand.CommandText = procedureName;
                    sqlCommand.CommandType = CommandType.StoredProcedure;

                    if (pidList == null || pidList.Count == 0)
                    {
                        // throw Exception...
                    }

                    string csvString = string.Join(",", pidList);
                    sqlCommand.Parameters.AddWithValue("@PIDLIST", csvString);
                    SqlDataReader sqlDataReader = sqlCommand.ExecuteReader();
                    int fieldCount = sqlDataReader.FieldCount;
                    bool coloumnNamesFlag = true;

                    while (sqlDataReader.Read())
                    {
                        List<string> recordList = new List<string>();
                        for (int ordinal = 0; ordinal < fieldCount; ++ordinal)
                        {
                            if (coloumnNamesFlag)
                            {
                                columnNamesList.Add(sqlDataReader.GetName(ordinal));
                            }

                            if (!sqlDataReader.IsDBNull(ordinal))
                                recordList.Add(sqlDataReader.GetString(ordinal));
                            else
                                recordList.Add("");
                        }
                        dataList.Add(recordList);
                        coloumnNamesFlag = false;
                    }
                    sqlDataReader.Close();
                }
            }

            return dataList;
        }


        public static List<List<string>> executeProcedureWithPIDDataTable(string procedureName, List<string> pidList, ref List<string> columnNamesList, string connectionSettings, string AppID, string FilterColumn,string FromDate,string ToDate)
        {
            List<List<string>> dataList = new List<List<string>>();
            using (SqlConnection sqlConnection = new SqlConnection(connectionSettings))
            {
                using (SqlCommand sqlCommand = new SqlCommand())
                {
                    if (sqlConnection.State != ConnectionState.Open)
                        sqlConnection.Open();

                    sqlCommand.CommandTimeout = 3600;
                    sqlCommand.Connection = sqlConnection;
                    sqlCommand.CommandText = procedureName;
                    sqlCommand.CommandType = CommandType.StoredProcedure;

                    if (pidList == null || pidList.Count == 0)
                    {
                        // throw Exception...
                    }

                    List<SqlDataRecord> sqlDataRecordList = new List<SqlDataRecord>();
                    SqlMetaData[] sqlMetaData = new SqlMetaData[1];
                    sqlMetaData[0] = new SqlMetaData("PID", SqlDbType.VarChar, 50);
                    SqlDataRecord row = null;

                    foreach (string pid in pidList)
                    {
                        row = new SqlDataRecord(sqlMetaData);
                        row.SetString(0, pid);
                        sqlDataRecordList.Add(row);
                    }

                    var pList = new SqlParameter("@PidList", SqlDbType.Structured);
                    var Filter = new SqlParameter("@FilterColumn", SqlDbType.NVarChar);
                    var FilterVlaue = new SqlParameter("@FilterVlaue", SqlDbType.NVarChar);
                    var FromDt = new SqlParameter("@FromDate", SqlDbType.NVarChar);
                    var ToDt = new SqlParameter("@ToDate", SqlDbType.NVarChar);

                    pList.TypeName = "dbo.StringListType";
                    pList.Value = sqlDataRecordList;
                    Filter.Value = FilterColumn;
                    FilterVlaue.Value = AppID;
                    FromDt.Value = FromDate;
                    ToDt.Value = ToDate;

                    sqlCommand.Parameters.Add(pList);
                    sqlCommand.Parameters.Add(Filter);
                    sqlCommand.Parameters.Add(FilterVlaue);
                    sqlCommand.Parameters.Add(FromDt);
                    sqlCommand.Parameters.Add(ToDt);

                    SqlDataReader sqlDataReader = sqlCommand.ExecuteReader();
                    int fieldCount = sqlDataReader.FieldCount;
                    bool coloumnNamesFlag = true;

                    while (sqlDataReader.Read())
                    {
                        List<string> recordList = new List<string>();
                        for (int ordinal = 0; ordinal < fieldCount; ++ordinal)
                        {
                            if (coloumnNamesFlag)
                            {
                                columnNamesList.Add(sqlDataReader.GetName(ordinal));
                            }

                            if (!sqlDataReader.IsDBNull(ordinal))
                                recordList.Add(sqlDataReader.GetString(ordinal));
                            else
                                recordList.Add("");
                        }
                        dataList.Add(recordList);
                        coloumnNamesFlag = false;
                    }
                    sqlDataReader.Close();
                }
            }

            return dataList;
        }

    }
}
