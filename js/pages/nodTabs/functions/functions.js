import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.css";

import { mockNodProfileData } from "./mockData.js";

import { API_BASE } from '../../../config.js';
import { fetchAPI } from '../../../../js/api/fetch-api.js';

import {renderTable} from '../../../api/render-table.js'
import { calcuateDispatchInputListener, recalculateDispatchCounts } from '../../../api/dispatch-calculate-percentage.js';

let nodFileStatusMapping;
let nodStatusMapping;

const columnsConfig = {
    data: [
        {
            title: "Action",
            data: "action",
            render: function(data, type, row) { 
                return `<button class="btn btn-primary btn-edit-nod-profile" data-solicitor-id="${row.solicitor_id}">Edit</button>`;
            }
        },
        { title: "Customer Name", data: "solicitor_code" },
        { title: "Solicitor Name", data: "solicitor_name" },
        { title: "Contact Name", data: "contact_name" },  // formal or test
        { title: "Contact Phone", data: "contact_phone1" }, 
        { 
            title: "Status", 
            data: "status", 
            render: function (data, type, row) {
                const object = Object.values(nodStatusMapping).find(s => s.ID === Number(data));
                const statusDisplay = object ? object.DISPLAY : (data ?? "1");
                return `<span>${statusDisplay}</span>`;
            }
        },
        { title: "BG Expire", data: "bank_guarantee_end_date" },        
    ],
    dispatchData: [
        {
            title: "Action",
            data: "action",
            render: function(data, type, row) {
                if (row.status == 1) {
                    return `<button class="btn btn-primary btn-dispatch-schedule-action" data-id="${row.schedule_id}" data-total-acc="${row.total_acc}">Dispatch</button>`;
                    
                } 
                else {
                    return `<button class="btn btn-primary btn-view-schedule-action" data-id="${row.schedule_id}">View</button>`;       
                }
            }
        },
        { title: "Schedule ID", data: "schedule_id" },
        { title: "File Name", data: "filename" },
        { title: "Account Total", data: "total_acc" },
        { title: "Amount Total", data: "total_amt" },
        { 
            title: "Status", 
            data: "status",
            render: function(data, type, row ) {
                const object = Object.values(nodFileStatusMapping).find(s => s.ID === Number(data));
                const statusDisplay = object ? object.DISPLAY : (data ?? "0");
                return `<span>${statusDisplay}</span>`;
            } 
        },
        { 
            title: "Error", 
            data: "error_message",
            render: function(data, type, row) {
                
                return `<span>${data ?? 'No error'}</span>`;
            } 
        },
        { title: "Upload date", data: "upload_date" },
        { title: "Assign Date", data: "assign_date" },
    ],
    viewSchedule: [
        { title: "Schedule ID", data: "schedule_id" },
        { title: "Solicitor", data: "solicitor_code" },
        { title: "Account Total", data: "total_acc" },
        { title: "Amount Total", data: "total_amt" },
        { title: "Assign Date", data: "assign_date" },
    ],
    displatchSchedule: [
        { 
            title: "Solicitor Code", 
            data: "solicitor_code",
            render: function(data, type, row) {
                return `<span class="d-none solicitor-id">${row.solicitor_id}</span><span>${data}</span>`
            }
        },
        { 
            title: "Allocation %", 
            data: "allocatioin_percentage",
            defaultContent: `<input type='text' value='0' class='nod-dispatch-allocation'></input>`
        },
        { 
            title: "Estimate Number", 
            data: "estimate_number", 
            defaultContent: ``
        },
    ]
};

async function loadNodProfileData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockNodProfileData["nodProfile"] || [];



    const url = `${API_BASE}/solicitorManage.php?endpoint=list_solicitor`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response;
    }
    else {
        console.error("Failed to fetch Solicitor list");
    }


}

let table = null;
export async function loadNodProfileTable() {
    const data = await loadNodProfileData();

    let type = "NOD";
    let body = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const nodJson  = await fetchAPI(url, body);
    nodStatusMapping  = nodJson.STATUS;


    const nodDispatchTable = renderTable("nod-profile-table", columnsConfig["data"] , data);

    // if (table) {
    //     table.destroy();
    //     document.querySelector("#nod-profile-table tbody").innerHTML = "";
    //     document.querySelector("#nod-profile-table thead").innerHTML = "";
    // }

    // table = new DataTable("#nod-profile-table", {
    //     data: data,
    //     columns: columnsConfig["data"],
    //     searching: false,
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });
}

async function loadDispatcheData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockNodProfileData["dispatch"] || [];

    const url = `${API_BASE}/dunningGroup.php?endpoint=list_nod_dispatch_schedule`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response.schedule_list;
    }
    else {
        console.error("Failed to fetch Dunning Group data");
    }
}

let dispatchTable;
export async function loadDispatchTable() {

    const type = "NODFILE";
    const body = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const nodFileJson  = await fetchAPI(url, body);
    nodFileStatusMapping = nodFileJson.Status;


    const data = await loadDispatcheData();

    calcuateDispatchInputListener("#nod-dispatch-table", 'nod-dispatch-allocation', 1, 2);


    const nodDispatchTable = renderTable("nod-dispatch-table", columnsConfig["dispatchData"] , data);
    recalculateDispatchCounts(1, 2, 1, 1, nodDispatchTable);
    // if (dispatchTable) {
    //     dispatchTable.destroy();
    //     document.querySelector("#nod-dispatch-table tbody").innerHTML = "";
    //     document.querySelector("#nod-dispatch-table thead").innerHTML = "";
    // }

    // dispatchTable = new DataTable("#nod-dispatch-table", {
    //     data: data,
    //     columns: columnsConfig["dispatchData"],
    //     searching: false,
    //     order: [],
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });
}


async function loadViewScheduleData(scheduleId) {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockNodProfileData["mockNodViewScheduleData"] || [];

    const url = `${API_BASE}/dunningGroup.php?endpoint=view_nod_dispatch_schedule&schedule_id=${scheduleId}`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        // return response.schedule_list;
        return response.list;
    }
    else {
        console.error("Failed to fetch Dunning Group data");
    }
}

let viewScheduleTable;
export async function loadViewScheduleTable(scheduleId) {
    const data = await loadViewScheduleData(scheduleId);

    renderTable("nod-view-schedule-table", columnsConfig["viewSchedule"] , data);

    // if (viewScheduleTable) {
    //     viewScheduleTable.destroy();
    //     document.querySelector("#nod-view-schedule tbody").innerHTML = "";
    //     document.querySelector("#nod-view-schedule thead").innerHTML = "";
    // }

    // viewScheduleTable = new DataTable("#nod-view-schedule-table", {
    //     data: data,
    //     columns: columnsConfig["viewSchedule"],
    //     searching: false,
       
    //     language: {
    //         emptyTable: "No Data"
    //     }
    // });
}


async function loadDisplatchScheduleData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockNodProfileData["mockdispatchScheduleData"] || [];

    const url = `${API_BASE}/solicitorManage.php?endpoint=list_solicitor`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response;
    }
    else {
        console.error("Failed to fetch Solicitor List");
    }
}

let nodDispatchScheduleTable;
export async function loadDispatchScheduleTable() {
    const data = await loadDisplatchScheduleData();

    calcuateDispatchInputListener("#nod-dispatch-schedule-table", 'nod-dispatch-allocation', 1, 2);

    // const nodDispatchScheduleTable = renderTable("nod-dispatch-schedule-table", columnsConfig["displatchSchedule"] , data);
    
    if (nodDispatchScheduleTable) {
        nodDispatchScheduleTable.destroy();
        document.querySelector("#nod-dispatch-schedule-table tbody").innerHTML = "";
        document.querySelector("#nod-dispatch-schedule-table thead").innerHTML = "";
    }

    const filteredData = data.filter(row => row.status == 1);

    nodDispatchScheduleTable = new DataTable("#nod-dispatch-schedule-table", {
        data: filteredData,
        columns: columnsConfig["displatchSchedule"],
        searching: false,
       
        language: {
            emptyTable: "No Data"
        }
    });
    
    recalculateDispatchCounts(1, 2, 1, 1, nodDispatchScheduleTable);

    
}

