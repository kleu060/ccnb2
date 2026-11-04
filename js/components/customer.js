import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.css";
import { customerMockData, customerContactMockData } from "./mockData.js";
import { API_BASE, APP_ROOT } from '../config.js';
import { logEvent } from '../logEvent.js';
import { fetchAPI } from '../api/fetch-api.js';
import {renderTable} from '../api/render-table.js'


// Keep reference to your DataTable
let customerTable = null;
let customerContactTable = null;

let accountStatusMapping;
let contactTypeMapping;
let contactStatusMapping;

// Define column configs for each type
const columnsConfig = {

    customerCol: [
        {
            title: "Account Number",
            data: "acc_code",
            render: function(data, type, row, meta) {
                if (type === 'display') {
                    return `<a href="${APP_ROOT}/account-inquiry?acc_code=${encodeURIComponent(data)}">${data}</a>`;
                }
                return data;
            }
        },

        { title: "ACC_ID", data: "acc_id" },
        { title: "Subscriber ID", data: "subscriber_id" },
        { title: "Parent Acct ID", data: "parent_account_id" },
        { 
            title: "Acct Status", 
            data: "account_status",
            render: function(data, type, row) {
                const statusObj = Object.values(accountStatusMapping).find(s => s.ID === Number(row.account_status));
                const statusDisplay = statusObj ? statusObj.DISPLAY : (row.account_status ?? "0");
                return `<span>${statusDisplay}</span>`;
            } 
        },
        { title: "Billable Flag", data: "billable" },
        { 
            title: "Credit Limit", 
            data: "credit_limit",
            render: function(data, type, row, meta) {
                if (type === 'display' && data != null) {
                    return (parseFloat(data) / 100).toFixed(2);
                }
                return data;
            }
        },
        { 
            title: "Outstanding", 
            data: "outstanding",
            render: function(data, type, row, meta) {
                if (type === 'display' && data != null) {
                    return (parseFloat(data) / 100).toFixed(2);
                }
                return data;
            }
        }
    ],


    customerContactCol: [
        { 
            title: "Contact Type", 
            data: "contact_type",
            render: function(data, type, row) {
                const statusObj = Object.values(contactTypeMapping).find(s => s.ID === Number(data));
                const statusDisplay = statusObj ? statusObj.DISPLAY : (data ?? "0");
                return `<span>${statusDisplay}</span>`;
            } 
        },
        { title: "Contact Info" , data: "contact_info"},
        { 
            title: "Status", 
            data: "status",
            render: function(data, type, row) {
                const statusObj = Object.values(contactStatusMapping).find(s => s.ID === Number(data));
                const statusDisplay = statusObj ? statusObj.DISPLAY : (data ?? "0");
                return `<span>${statusDisplay}</span>`;
            } 
        },
        { title: "Updated By" , data: "updated_by"},
        { title: "Updaate Date" , data: "update_date"},
    ]
};

// Mock API fetch for demonstration
// async function fetchData(customerNo) {
//     // const queryString = new URLSearchParams(formData).toString();
//     // const url = `${API_BASE}/index.php?endpoint=accinq_2001`;
//     // const response= await fetchAPI(url, formData); 
//     // return response;
//     await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
//     return customerMockData["data"] || [];
// }

// Initialize or rebuild DataTable
export async function loadCustomerTable(customerData) {

    const type = "Account";
    const body = {
        type
    };
    const url2 = `${API_BASE}/getMapping.php`;
    const accountJson  = await fetchAPI(url2, body);
    accountStatusMapping  = accountJson.Status;

    renderTable("customer-table", columnsConfig["customerCol"] , customerData);
}

async function fetchCustomerContactData(customerNo) {

    await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    return customerContactMockData["data"] || [];
}


export async function loadCustomerContactTable(customerContactData) {



    // const customerContactData = await fetchCustomerContactData(customerNo);

    if (customerContactTable) {
        customerContactTable.destroy();
        document.querySelector("#customer-contact-table tbody").innerHTML = "";
        document.querySelector("#customer-contact-table thead").innerHTML = "";
    }

    // Create Adjustable DataTable
    // let errorMsg = "No record found";
    // let data;
    // if ( !customerData.success) {
    //     errorMsg = activeListAssignmentData.error_description
    //     data = [];
    // }
    // else {
    //     data = JSON.parse(customerData.response);
    // }
    let errorMsg = "No Data";

    let type = "Contact";
    let body = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const contactJson  = await fetchAPI(url, body);
    contactTypeMapping  = contactJson.Type;
    contactStatusMapping  = contactJson.Status;

    customerContactTable = new DataTable("#customer-contact-table", {
            data:  customerContactData,
            columns: columnsConfig["customerContactCol"],
            searching: false,
            language: {
                emptyTable: errorMsg
            }
        });
}