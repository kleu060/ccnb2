import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.css";
import { API_BASE } from '../../../config.js';
import { fetchAPI } from '../../../api/fetch-api.js';
import {renderTable} from '../../../api/render-table.js'


import { mockData } from "./mockData.js";

let extendedDataMapping;
let paymentTypeMapping;
let languageMapping;
let frequencyMapping;
let regionMapping;


const columnsConfig = {
    accountListData: [
        { 
            title: "Action", 
            data: "acc_id",
            render: function(data, type, row) {
                return `
                    <a class="btn btn-primary" href="/ccnb2/account-inquiry?tab=collect&acc_id=${data}">View</a>
                    <a class="btn btn-primary btn-update-extended-data"  data-acc-id=${data}>Update Extended Data</a>
                    `;
            }
        },
        { title: "Account Number", data: "acc_id" },
        { title: "Region", data: "region" },
        { title: "Subscriber Status", data: "subs_status" },
        { title: "Extended Data", data: "ext_data" },
        { 
            title: "Extended Data", 
            data: "ext_data_id",
            render: function (data, type, row) {
                
                let options = `<select class="sel-extended-data form-select-sm">`;
                options += Object.entries(extendedDataMapping)
                    .map(([key, value]) => {


                        if ( data == value.ID ) {
                            return `<option value="${value.ID}" selected>${value.DISPLAY}</option>`
                        }
                        else {
                            return `<option value="${value.ID}">${value.DISPLAY}</option>`
                        }
                        
                    })
                    .join('');
                options += `</select>`;

                console.log(options);
                return options;
            }
            
        },        
    ],
    accountHierarchyData: [
        { title: "Account Number", data: "acc_id" },
        { title: "Subscriber Status", data: "subs_status" },
        { title: "MSISDN", data: "msisdn" },
        { title: "Account Type", data: "type" },
        { title: "CTC", data: "ctc" },
        { title: "Credit Limit", data: "credit_limit" },
        { title: "Outstanding Balance", data: "outstanding_balance"},
        { title: "Overdue Amount", data: "overdue_amount"}
    ],
    distirubtionProfileData: [
        
        { 
            title: "Action", 
            data: "dist_id",
            render:  function(data, type, row) {
                return `<button class="btn btn-primary btn-edit-distribution-profile" 
                    data-dist-id="${data}"
                    data-company-name="${row.dist_company_name}"
                    data-payment-type-id="${row.payment_type_id}"
                    data-payment-center-id="${row.payment_center_id}"
                    data-language-id="${row.language_id}"
                    data-ext-data-id="${row.ext_data_id}"
                    data-frequency-id="${row.frequency_id}"
                    data-sam-id="${row.sam_id}"
                    data-email="${row.email}"
                    data-contact="${row.contact}"
                    >
                    Update</button>`
            }
        },
        { title: "Company Name", data: "dist_company_name" },
        { 
            title: "Payment Type", 
            data: "payment_type_id",
            render: function (data, type, row) {

                const obj = Object.values(paymentTypeMapping).find(s => s.ID === Number(data));
                const display = obj ? obj.DISPLAY : (data ?? "1");
                return `<span>${display}</span>`
                
            }
            
        },
        { 
            title: "Payment Center", 
            data: "payment_center_id",
            render: function (data, type, row) {
                const obj = Object.values(regionMapping).find(s => s.ID === Number(data));
                const display = obj ? obj.DISPLAY : (data ?? "1");
                return `<span>${display}</span>`
            }
        },
        { 
            title: "Language", 
            data: "language_id",
            render: function (data, type, row) {
                const obj = Object.values(languageMapping).find(s => s.ID === Number(data));
                const display = obj ? obj.DISPLAY : (data ?? "1");
                return `<span>${display}</span>`;
                
            }
        },
        
        { 
            title: "Extended Data", 
            data: "ext_dat_id",
            render: function (data, type, row) {
                const obj = Object.values(extendedDataMapping).find(s => s.ID === Number(data));
                const display = obj ? obj.DISPLAY : (data ?? "1");
                return `<span>${display}</span>`;
            }
        },
        { 
            title: "Frequency", 
            data: "frequency_id",
            render: function (data, type, row) {
                const obj = Object.values(frequencyMapping).find(s => s.ID === Number(data));
                const display = obj ? obj.DISPLAY : (data ?? "1");
                return `<span>${display}</span>`;

            }
        },
    ],
    picData: [
        {
            title: "Action", 
            data: "cam_id", 
            render: function(data, type, row) {
                return `<button class="btn btn-primary btn-edit-cam" 
                    data-cam-id="${data}"
                    data-cam-name="${row.name}"
                    data-cam-fullname="${row.fullname}"
                    data-cam-email="${row.email}"
                    data-cam-phone="${row.phone}"
                >
                Edit</button>`
            }
        },
        { title: "Name", data: "name" },
        { title: "Full Name", data: "fullname" },
        { title: "Email", data: "email" },
        { title: "Phone", data: "phone" },

    ],
    picSalesManagerData: [
        {
            title: "Action", 
            data: "sam_id", 
            render: function(data, type, row) {
                return `<button class="btn btn-primary btn-edit-sam" 
                    data-cam-id="${data}"
                    data-cam-name="${row.name}"
                    data-cam-fullname="${row.fullname}"
                    data-cam-email="${row.email}"
                    data-cam-phone="${row.phone}"
                >
                Edit</button>`
            }
        },
        { title: "Name", data: "name" },
        { title: "Full Name", data: "fullname" },
        { title: "Email", data: "email" },
        { title: "Phone", data: "phone" },

    ]
};



export async function getAccountListingData(body) {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockData["accountListingData"] || [];

    const url = `${API_BASE}/enterprise301.php?endpoint=search_brn`;
    const responseJson = await fetchAPI(url, body);
    if ( responseJson.success == true ) {
        // const response =  JSON.parse(responseJson.response);
        // return response.acc_list;
        const safeJsonString = responseJson.response.replace(/:\s*(\d{15,})/g, ': "$1"');
        const parsedData = JSON.parse(safeJsonString);
        
        return parsedData.acc_list;
    }
    else {
        console.error("Failed to fetch campaign data");
    }
}
export async function renderAccoutListingTable (body) {

    let type = "Enterprise";
    let bodyType = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const enterpriseJson  = await fetchAPI(url, bodyType);
    extendedDataMapping  = enterpriseJson.ExtendedData;
    console.log("extendedDataMapping: ");
    console.log(extendedDataMapping);

    

    const data = await getAccountListingData(body);
    renderTable("account-listing-table", columnsConfig["accountListData"] , data);

    
    
    // if (table) {
    //     table.destroy();
    //     document.querySelector("#account-listing-table tbody").innerHTML = "";
    //     document.querySelector("#account-listing-table thead").innerHTML = "";
    // }
    
    // console.log(data);
    // // Create new DataTable
    // table = new DataTable("#account-listing-table", {
    //     data: data,
    //     columns: columnsConfig["accountListData"],
    //     searching: false,
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });

}

export async function getAccountHierarchyData(acc_id) {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockData["accountHierarchygData"] || [];

    const url = `${API_BASE}/enterprise301.php?endpoint=account_hierarchy&acc_id=${acc_id}`;
    const body = {
        acc_id
    };
    const responseJson = await fetchAPI(url, body);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response.acc_list
    }
    else {
        console.error("Failed to fetch Account HierarchyData data");
    }

}

let table;
let accountHierarchytable = null;
export async function renderAccountHierarchyTable (acc_id) {
    const data = await getAccountHierarchyData(acc_id);

    renderTable("account-hierarchy-table", columnsConfig["accountHierarchyData"] , data);

    // if (accountHierarchytable) {
    //     accountHierarchytable.destroy();
    //     document.querySelector("#account-hierarchy-table tbody").innerHTML = "";
    //     document.querySelector("#account-hierarchy-table thead").innerHTML = "";
    // }
    
    // console.log(data);
    // // Create new DataTable
    // table = new DataTable("#account-hierarchy-table", {
    //     data: data,
    //     columns: columnsConfig["accountHierarchyData"],
    //     searching: false,
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });

}

// export async function getDistributionProfileyData() {
//     await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
//     return mockData["distirubtionProfileData"] || [];
// }

let distributionProfileTable = null;
export async function renderDistributionProfileTable(data) {
    // const data = await getDistributionProfileyData();

    let type = "Enterprise";
    let bodyType = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const enterpriseJson = await fetchAPI(url, bodyType);
    extendedDataMapping = enterpriseJson.ExtendedData;
    paymentTypeMapping = enterpriseJson.PaymentType;
    languageMapping = enterpriseJson.Language;
    frequencyMapping = enterpriseJson.Frequency;
    regionMapping = enterpriseJson.Region;
    

    renderTable("distribution-profile-table", columnsConfig["distirubtionProfileData"] , data);

    // if (distributionProfileTable) {
    //     distributionProfileTable.destroy();
    //     document.querySelector("#distribution-profile-table tbody").innerHTML = "";
    //     document.querySelector("#distribution-profile-table thead").innerHTML = "";
    // }
    
    // console.log(data);
    // // Create new DataTable
    // distributionProfileTable = new DataTable("#distribution-profile-table", {
    //     data: data,
    //     columns: columnsConfig["distirubtionProfileData"],
    //     searching: false,
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });

}


async function getPicData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockData["picData"] || [];
    const url = `${API_BASE}/enterprise301.php?endpoint=list_credit_account_manager`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response.list;
    }
    else {
        console.error("Failed to fetch PIC data");
    }
}

let picTable = null;
export async function renderPicTable() {
    const data = await getPicData();
    renderTable("pic-table", columnsConfig["picData"] , data);

}


async function getPicSalesAccountData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockData["picSalesAccountData"] || [];
    const url = `${API_BASE}/enterprise301.php?endpoint=list_sales_account_manager`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response.list;
    }
    else {
        console.error("Failed to fetch PIC data");
    }
}

let picSalesAccountTable = null;
export async function renderPicSalesAccountTable() {
    const data = await getPicSalesAccountData();

    renderTable("pic-sales-account-table", columnsConfig["picSalesManagerData"] , data);

}