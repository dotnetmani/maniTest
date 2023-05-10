using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;

namespace TOMS.Models
{
    public class WorkFlow
    {

        public static DataTable ListToDataTable(List<string> list)
        {
            DataTable table = new DataTable();
            table.TableName = "AppList";
            // Get max columns.
            int columns = 1;

            for (int i = 0; i < columns; i++)
            {
                table.Columns.Add("AppList");
            }
            // Add rows.

            foreach (var array in list)
            {
                table.Rows.Add(array);
            }
            return table;
        }

    }
}