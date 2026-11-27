import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.css";
import { API_BASE } from '../../../config.js';
import { fetchAPI } from '../../../../js/api/fetch-api.js';
import {renderTable} from '../../../api/render-table.js'


const columnsConfig = {
    campaignTable: [
        { 
            title: "Action", 
            data: "status_id",
            render: function(data, type, row) {
                if ( data == 3 ) { //ACKNOWLEDGED
                    return `<button class="btn btn-primary btn-download" data-batch-id="${row.batch_id}">Download</button>`;
                }
                else {
                    return `<button class="btn btn-primary btn-acknowledge" data-batch-id="${row.batch_id}">Acknowledge</button>`;
                }
            }
        },
        { title: "Batch ID", data: "batch_id"},
        { title: "Schedule Date", data: "schedule_date"},
        { title: "Record Count", data: "record_count"},

    ],
};

const mockData = {
    campaignTableData: [
        {
            action: '<button class="btn btn-primary btn-dca-agency-download">Download</button>',
            id: '103211',
            date: '20260501',
            record_count: '321',
        },
        {
            action: '<button class="btn btn-primary btn-dca-agency-download">Download</button>',
            id: '103212',
            date: '20260502',
            record_count: '355',
        },
        {
            action: '<button class="btn btn-primary btn-dca-agency-download">Download</button>',
            id: '103213',
            date: '20260504',
            record_count: '450',
        },
        {
            action: '<button class="btn btn-primary btn-dca-agency-download">Download</button>',
            id: '103214',
            date: '20260505',
            record_count: '482',
        },
        {
            action: '<button class="btn btn-primary btn-dca-agency-download">Download</button>',
            id: '103215',
            date: '20260505',
            record_count: '102',
        },
    ], 
};


async function getCampaignData() {
    // await new Promise(resolve => setTimeout(resolve, 200)); // simulate API
    // return mockData["campaignTableData"] || [];

    const url = `${API_BASE}/dcaDispatchManage.php?endpoint=list_dca_agency_batch`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        return response.list;
    }
    else {
        console.error("Failed to fetch Account HierarchyData data");
    }
}

let campaignTable = null;
export async function loadCampaignTable() {
    const data = await getCampaignData();

    renderTable("dca-agency-campaign-table", columnsConfig["campaignTable"] , data);

}
