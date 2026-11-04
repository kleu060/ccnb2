// Page 502, Dunning Group > Dunning Group Setup

import * as bootstrap from 'bootstrap'; // Add this at the top

// import { loadDunningGroupSetupTable } from "./functions/functions.js";
import { renderEditDunningVersionForm } from "./components/editDunningVersionForm.js";
import { renderEditDunningGroupForm } from "./components/editDunningGroupForm.js";
// import { renderCreateDunningGroupForm } from "./components/createDunningGroupForm.js";
import { renderDunningGroupTable } from "./components/renderDunningGroupTable.js" 
import { renderDunningVersionTable } from "./components/renderDunningVersionTable.js" 
// import { renderCampaignTable } from "./components/renderCampaignTable.js" 

import { loadDunningGroupTable, loadDunningVersionTable  } from "./functions/functions.js";

import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../../js/api/fetch-api.js';

import TomSelect from 'tom-select';

export async function renderDunningGroupSetupTab(activeTab) {

    const dunningGroupTable = await renderDunningGroupTable(true);
    const editDunningGroupForm = await renderEditDunningGroupForm() 
    const dunningVersionTable = await renderDunningVersionTable();
    const editDunningVersionForm = await renderEditDunningVersionForm();
    // const campaignTable = await renderCampaignTable(true);

    const type = "Dunning";
    const body = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const DunningJson  = await fetchAPI(url, body);
    const DunningOperators  = DunningJson.OPERATORS;
    const dunningCriteria = DunningJson.CRITERIA;
    const dunningNPSI = DunningJson.NPSI;

    const html =  `
        <div class="tab-pane fade ${activeTab === 'setup' ? 'show active' : ''}" id="dunning-group-setup-tab" role="tabpanel" aria-labelledby="dunning-group-setup-tab">
            <div class="container-fluid">
                <div class="d-flex gap-2 mb-3">
                    <h1>Dunning Group Setup</h1>
                </div>
                <section id="dunning-group-setup-section">
                    ${dunningGroupTable}
                </section>
                <section id="dunning-group-edit-form-section" class="d-none">
                   ${editDunningGroupForm}
                </section>


                
                <hr />

                <section id="dunning-group-version-table-section">
                    ${dunningVersionTable}
                </section>

                <section id="dunning-version-edit-form-section" class="d-none">
                    ${editDunningVersionForm}
                </section>

                
            </div>
            
        </div>
    `;

    setTimeout(async function(){
            // loadDunningGroupSetupTable();

            const dunningGroupSetupSection = document.getElementById('dunning-group-setup-section');
            const dunningGroupEditFormSection = document.getElementById('dunning-group-edit-form-section');
            // const dunningGroupCreateFormSection = document.getElementById('dunning-group-create-form-section');
            
            
            const dunningGroupVersionTableSection = document.getElementById('dunning-group-version-table-section');
            const dunningGroupVersionTable = document.getElementById('dunning-group-version-table');
            const dunningVersionEditFormSection = document.getElementById('dunning-version-edit-form-section');
            const editDunningGroupFormErrorMessage = document.getElementById("edit-dunning-group-form-error-message");


            const tableContainer = document.getElementById('dunning-group-setup-table');
            if (tableContainer) {
                tableContainer.addEventListener('click', async (e) => {
                    
                    // edit Dunning Group
                    const btn = e.target.closest('.btn-edit-dunning-group');
                    if (btn) {

                        const dunningGroupId = btn.dataset.dunningId;
                        const dunningGroupName = btn.dataset.dunningName;
                        const dunningGroupPriority = btn.dataset.dunningPriority;
                        const dunningGroupRemark = btn.dataset.dunningRemark;

                        console.log("dunningGroupName: " + dunningGroupName);

                        document.getElementById("dunning-group-id-edit").value = dunningGroupId;
                        document.getElementById("dunning-group-name-edit").value = dunningGroupName;
                        document.getElementById("dunning-group-priority-edit").value = dunningGroupPriority;
                        document.getElementById("dunning-group-remark-edit").value = dunningGroupRemark;

                        editDunningGroupFormErrorMessage.innerHTML = "";
                        
                        dunningGroupSetupSection.classList.add("d-none");
                        dunningGroupEditFormSection.classList.remove("d-none");

                        // clearUserData();
                        // const campaignId = btn.getAttribute('data-campaign-id');
                        // updateUserData(user);
                    }

                    

                    const btnDunningGroupViewVersion = e.target.closest('.btn-dunning-group-view-version');
                    if ( btnDunningGroupViewVersion ) {
                        
                        const dunningGroupId = btnDunningGroupViewVersion.dataset.dunningId;
                        const dunningGroupPriority = btnDunningGroupViewVersion.dataset.dunningPriority;
                        const dunningGroupName = btnDunningGroupViewVersion.dataset.dunningGroupName;

                        const dunningGroupIdEditAction = document.getElementById('dunning-group-id-edit-action');
                        dunningGroupIdEditAction.value = "create";

                        // Load the Dunning Group Version table
                        await loadDunningVersionTable(dunningGroupId, dunningGroupPriority, dunningGroupName, true);

                        dunningGroupVersionTableSection.classList.remove("d-none");
                        dunningVersionEditFormSection.classList.add("d-none");
                    }
                });
            }

            

            if (dunningGroupVersionTable) {
                dunningGroupVersionTable.addEventListener('click', async(e) => {
                    // Create Dunning Group Version

                    const showCriteriaBtn = e.target.closest('.show-criteria');
                    if (showCriteriaBtn) {
                        const versionId = showCriteriaBtn.dataset.versionId;
                        const dunningGroupName = showCriteriaBtn.dataset.dunningGroupName;
                        const dunningGroupStatus = showCriteriaBtn.dataset.dunningGroupStatus;

                        document.getElementById('criteria-modal-dunning-group-name').innerHTML = dunningGroupName;
                        document.getElementById('criteria-modal-dunning-group-status').innerHTML = dunningGroupStatus;

                        const modalElement = document.getElementById("criteria-version-modal");
                        const criteriaModal = new bootstrap.Modal(modalElement);

                        const fetchDunningLogicUrl = `${API_BASE}/dunningGroup.php?endpoint=view_dunning_logic&versionId=${versionId}`;
                        const dunningLogicResponse = await fetchAPI(fetchDunningLogicUrl);

                        let criteriaContent = "";
                        if ( dunningLogicResponse.success ) {
                            resetLogicsValue();
                            
                            const dunningLogics = JSON.parse(dunningLogicResponse.response);
                            console.log(dunningLogics);


                            const entryCriteriaVersionTable = document.getElementById('entry-criteria-version-table-body');
                            
                            const operatorList  =  Object.values(DunningOperators);
                            const criteriaList =  Object.values(dunningCriteria);

                            let criteriaName,operatorName, values,match;
                            dunningLogics.entry_logics.forEach( criteria => {
                                
                                match = criteriaList.find(item => item.ID == criteria.criteria);
                                criteriaName = match ? match.DISPLAY : "";

                                match = operatorList.find(item => item.ID == criteria.operator);
                                operatorName = match ? match.DISPLAY : "";

                                values = criteria.values;
                                if (criteria.criteria == 1 ||
                                    criteria.criteria == 2 ||       // Boolean
                                    criteria.criteria == 4 ||
                                    criteria.criteria == 5 ||
                                    criteria.criteria == 9 ||       
                                    criteria.criteria == 10 ||      // Boolean
                                    criteria.criteria == 12 || 
                                    criteria.criteria == 18 ||      // Boolean
                                    criteria.criteria == 19 || 
                                    criteria.criteria == 20 ||
                                    criteria.criteria == 21 ||
                                    criteria.criteria == 22 

                                    
                                ) { // NPSI

                                    if (criteria.criteria == 2 ||
                                        criteria.criteria == 10 ||
                                        criteria.criteria == 18 
                                    ){
                                        values = criteria.values == 0 ? "No" : "Yes";
                                    }
                                    else {

                                        // const dunningCriteria = criteriaList.NPSI;
                                        // console.log(dunningCriteria.NPSI);
                                        const targetId = Number(criteria.criteria); 
                                        const conf = criteriaList.find(item => item.ID === targetId);
                                        const list = conf.SELECTION;


                                        
                                        let valuesArray = [];
                                        if (Array.isArray(criteria.values)) {
                                            valuesArray = criteria.values.length === 1 && typeof criteria.values[0] === 'string'
                                                ? criteria.values[0].split(',')
                                                : criteria.values;
                                        } else if (typeof criteria.values === 'string') {
                                            valuesArray = criteria.values.split(',');
                                        }

                                        // 2. Map over the isolated individual IDs cleanly
                                        values = valuesArray.map(savedId => {
                                            // Find the matching item in your list by comparing individual IDs
                                            const match = list.find(item => item.ID == savedId);
                                            return match ? match.DISPLAY : savedId;
                                        }).join(', ');
                                    }
                                }

                                criteriaContent += `
                                    <tr>
                                        <td>
                                            ${criteriaName}
                                        </td>
                                        <td>
                                            ${operatorName}
                                        </td>
                                        <td>
                                            ${values}
                                        </td>
                                    </tr>
                                `;
                                
                                
                            });

                            entryCriteriaVersionTable.innerHTML = criteriaContent;

                            let exitCriteriaContent;
                            const exitCriteriaVersionTable = document.getElementById('exit-criteria-version-table-body');
                            dunningLogics.exit_logics.forEach( criteria => {
                                
                                match = criteriaList.find(item => item.ID == criteria.criteria);
                                criteriaName = match ? match.DISPLAY : "";

                                match = operatorList.find(item => item.ID == criteria.operator);
                                operatorName = match ? match.DISPLAY : "";

                                values = criteria.values;
                                if (criteria.criteria == 1 ||
                                    criteria.criteria == 2 ||       // Boolean
                                    criteria.criteria == 4 ||
                                    criteria.criteria == 5 ||
                                    criteria.criteria == 9 ||       
                                    criteria.criteria == 10 ||      // Boolean
                                    criteria.criteria == 12 || 
                                    criteria.criteria == 18 ||      // Boolean
                                    criteria.criteria == 19 || 
                                    criteria.criteria == 20 ||
                                    criteria.criteria == 21 ||
                                    criteria.criteria == 22 

                                    
                                ) { // NPSI

                                    if (criteria.criteria == 2 ||
                                        criteria.criteria == 10 ||
                                        criteria.criteria == 18 
                                    ){
                                        values = criteria.values == 0 ? "No" : "Yes";
                                    }
                                    else {

                                        // const dunningCriteria = criteriaList.NPSI;
                                        // console.log(dunningCriteria.NPSI);
                                        const targetId = Number(criteria.criteria); 
                                        const conf = criteriaList.find(item => item.ID === targetId);
                                        const list = conf.SELECTION;


                                        
                                        let valuesArray = [];
                                        if (Array.isArray(criteria.values)) {
                                            valuesArray = criteria.values.length === 1 && typeof criteria.values[0] === 'string'
                                                ? criteria.values[0].split(',')
                                                : criteria.values;
                                        } else if (typeof criteria.values === 'string') {
                                            valuesArray = criteria.values.split(',');
                                        }

                                        // 2. Map over the isolated individual IDs cleanly
                                        values = valuesArray.map(savedId => {
                                            // Find the matching item in your list by comparing individual IDs
                                            const match = list.find(item => item.ID == savedId);
                                            return match ? match.DISPLAY : savedId;
                                        }).join(', ');
                                    }
                                }

                                exitCriteriaContent += `
                                    <tr>
                                        <td>
                                            ${criteriaName}
                                        </td>
                                        <td>
                                            ${operatorName}
                                        </td>
                                        <td>
                                            ${values}
                                        </td>
                                    </tr>
                                `;                                
                            });
                            exitCriteriaVersionTable.innerHTML = exitCriteriaContent;

                            criteriaModal.show();
                        }
                    }

                    function resetLogicsValue() {
                        document.querySelectorAll(".crit-enable-checkbox").forEach( chkbox => {
                            chkbox.checked = false;
                        });
                        document.querySelectorAll(".crit-operators-select").forEach( select => {
                            select.value = "";
                        });
                        document.querySelectorAll(".criteria-values").forEach( input => {
                            input.value = "";
                        });

                    }

                    async function  fillCriterias(dunningLogicResponse) {
                        const dunningLogics = JSON.parse(dunningLogicResponse.response);
                        console.log(dunningLogics);
                        let checkboxElement;
                        let optionElement;
                        let valueElement;
                        let valueEndElement;
                        let valueString;
                        
                        const url = `${API_BASE}/getMapping.php`;
                        const DunningJson = await fetchAPI(url, body);
                        const dunningCriteria = DunningJson.CRITERIA;

                        
                        function displayCriteria( criteria, display) {
                            

                            console.log(criteria);
                            // 1. Find the VARTYPE configuration from your dunningCriteria object
                            const criteriaConfig = Object.values(dunningCriteria).find(item => item.ID == criteria.criteria);
                            const vartype = criteriaConfig ? criteriaConfig.VARTYPE : null;
                            console.log(`Criteria ID: ${criteria.criteria}, VARTYPE: ${vartype}`);

                            checkboxElement = document.getElementById(`${display}-crit-${criteria.criteria}`);
                            checkboxElement.checked = true;

                            optionElement = document.getElementById(`${display}-crit-${criteria.criteria}-option`);
                            console.log("criteria operator: " + criteria.operator);
                            optionElement.value = criteria.operator;

                            valueElement = document.getElementById(`${display}-crit-${criteria.criteria}-value`);
                            valueEndElement = document.getElementById(`${display}-crit-${criteria.criteria}-end-value`);
                            

                            // 2. Handle assignments dynamically based on VARTYPE
                            if (vartype === "SELECTION" || vartype === "MULTI_SELECTION" ) {
                                let tomselect = valueElement.tomselect;
                                if (tomselect) {
                                    tomselect.clear(true); // Clear without firing change event

                                    
                                    // 1. CRITICAL: Flatten ["1,3,2"] into a clean flat array: ['1', '3', '2']
                                    let valuesArray = [];
                                    if (Array.isArray(criteria.values)) {
                                        valuesArray = criteria.values.length === 1 && typeof criteria.values[0] === 'string'
                                            ? criteria.values[0].split(',')
                                            : criteria.values;
                                    } else if (typeof criteria.values === 'string') {
                                        valuesArray = criteria.values.split(',');
                                    }

                                    // 2. Map the flattened individual IDs to their correct friendly display labels
                                    const selectionOptions = criteriaConfig.SELECTION || [];
                                    const formattedOptions = valuesArray.map(savedId => {
                                        const match = selectionOptions.find(item => item.ID == savedId);
                                        return {
                                            value: savedId,
                                            text: match ? (match.DISPLAY || match.ID) : savedId
                                        };
                                    });
                                    

                                    if ( criteria.operator == 3 
                                        || criteria.operator == 4
                                        || criteria.operator == 5
                                        || criteria.operator == 6
                                        || criteria.operator == 7
                                        
                                    ) {
                                        console.log("convert tomselect to single selection");
                                        //Make tomselect select selection if BIGGER, BIGGER_EQUAL, EQUAL, SMALLER_EQUAL, SMALLER
                                        tomselect.destroy();
                                        tomselect = new TomSelect(valueElement, {
                                            // plugins: ['remove_button'],
                                            create: false,
                                            persist: false,
                                            placeholder: 'Input Values...',
                                            maxItems: 1,
                                            createOnBlur: true,
                                        });
                                    }
                                    else {
                                        console.log("convert tomselect to multi selection");
                                        //Make tomselect select selection if BIGGER, BIGGER_EQUAL, EQUAL, SMALLER_EQUAL, SMALLER
                                        tomselect.destroy();
                                        tomselect = new TomSelect(valueElement, {
                                            // plugins: ['remove_button'],
                                            create: false,
                                            persist: false,
                                            placeholder: 'Input Values...',
                                            maxItems: null,
                                            createOnBlur: true
                                        });
                                    }
                                    tomselect.addOptions(formattedOptions);

                                    // const valuesArray = criteria.values.split(',');
                                    console.log("Setting split multiselect values:", valuesArray);
                                    tomselect.setValue(valuesArray);
                                }
                            }
                            else if (vartype === "BOOLEAN") {
                                const tomselect = valueElement.tomselect;
                                if (tomselect) {
                                    tomselect.clear(true); // Clear without firing change event

                                    let valuesArray = [];
                                    if (Array.isArray(criteria.values)) {
                                        valuesArray = criteria.values.length === 1 && typeof criteria.values[0] === 'string'
                                            ? criteria.values[0].split(',')
                                            : criteria.values;
                                    } else if (typeof criteria.values === 'string') {
                                        valuesArray = criteria.values.split(',');
                                    }

                                    // Convert criteria.values array into the { value, text } objects TomSelect needs
                                    const selectionOptions = [
                                        { ID: 1, DISPLAY: "Yes" },
                                        { ID: 0, DISPLAY: "No" }
                                    ];
                                    const formattedOptions = valuesArray.map(savedId => {
                                        const match = selectionOptions.find(item => item.ID == savedId);
                                        return {
                                            value: savedId,
                                            text: match ? (match.DISPLAY || match.ID) : savedId
                                        };
                                    });

                                    console.log(formattedOptions);
                                    console.log(criteria.values);
                                    tomselect.addOptions(formattedOptions);
                                    tomselect.setValue(criteria.values, true);
                                }
                            }
                            else if (vartype === "DATE") {
                                const defaultValue = criteria.values;
                                valueElement.value = defaultValue[0] !== undefined ? defaultValue[0] : '';

                                if ( valueEndElement ) {
                                    if (criteria.operator == 8 ) {
                                        valueEndElement.value = defaultValue[1] ? defaultValue[1] : '';
                                        valueEndElement.classList.remove("d-none");
                                    }
                                    else {
                                        valueEndElement.value = "";
                                        valueEndElement.classList.add("d-none");
                                    }
                                }
                            }
                            else {

                                if ( vartype === "NUMERIC" ){
                                    if ( criteria.operator == 1 || criteria.operator == 2 ) {
                                        console.log(criteria.values);
                                        let numericValueArray = [];

                                        if (criteria.values !== undefined && criteria.values !== null && criteria.values !== '') {
                                            if (typeof criteria.values === 'string') {
                                                numericValueArray = criteria.values.split(',');
                                            } else {
                                                // If it's already a number or single value, wrap it in an array
                                                numericValueArray = criteria.values[0].split(',');
                                                // console.log("2: " + numericValueArray);
                                            }
                                        }
                                        let tomselect = valueElement.tomselect;
                                        if (tomselect) {
                                            tomselect.destroy();
                                        }
                                        tomselect = new TomSelect(valueElement, {
                                            plugins: ['remove_button'],
                                            create: true,
                                            persist: false,
                                            placeholder: 'Input Values...',
                                            maxItems: null,
                                            createOnBlur: true
                                        });

                                        numericValueArray.forEach(val => {
                                            tomselect.addOption({ value: val, text: val });
                                        });
                                        console.log(numericValueArray);
                                        tomselect.setValue(numericValueArray);
                                        
                                    }
                                    else {
                                        console.log("overdue date: ");
                                        console.log(criteria.values);
                                        let tomselect = valueElement.tomselect;
                                        if (tomselect) {
                                            tomselect.destroy();
                                        }
                                        tomselect = new TomSelect(valueElement, {
                                            plugins: ['remove_button'],
                                            create: true,
                                            persist: false,
                                            placeholder: 'Input Values...',
                                            maxItems: 1,
                                            createOnBlur: true
                                        });
                                        tomselect.addOption({ value: criteria.values[0], text: criteria.values[0] });
                                        tomselect.setValue(criteria.values[0]);
                                    }
                                }
                                else {
                                    // Standard DOM elements (Inputs, Date Pickers, Boolean Drops) do not use TomSelect
                                    // Pull the raw scalar value safely out of your criteria.values array
                                    const defaultValue = criteria.values;
                                    valueElement.value = defaultValue[0] !== undefined ? defaultValue[0] : '';

                                    if ( valueEndElement ) {
                                        if (criteria.operator == 8 ) {
                                            valueEndElement.value = defaultValue[1] ? defaultValue[1] : '';
                                            valueEndElement.classList.remove("d-none");
                                        }

                                        else {
                                            valueEndElement.value = "";
                                            valueEndElement.classList.add("d-none");
                                        }
                                    }
                                }
                            }

                        
                        }

                        // Reset all criteria field before display
                        const campaignCriterias = document.querySelectorAll('.campaign-criterias');
                        campaignCriterias.forEach(ele =>  {
                            const inputs = ele.querySelectorAll('input, select');
                            inputs.forEach(inputElement => {
                                if (inputElement.tomselect) {
                                    inputElement.tomselect.clear(true);
                                }
                                else {
                                    inputElement.value = "";
                                }
                            });
                        });

                        dunningLogics.entry_logics.forEach(  function (criteria) {
                            displayCriteria(criteria, "entry");
                        });

                        // dunningLogics.exit_logics
                        dunningLogics.exit_logics.forEach(  function (criteria) {
                            displayCriteria(criteria, "exit");
                        });

                        // const critOperatorsSelect = document.querySelectorAll('.crit-operators-select');
                        // critOperatorsSelect.forEach(el => {
                        //     // 1. Create a native JavaScript change event
                        //     const event = new Event('change', { bubbles: true });
                            
                        //     // 2. Dispatch/Trigger the event on the select element
                        //     el.dispatchEvent(event);
                        // });
                    }

                    const createDunningVersionBtn = e.target.closest('.btn-dunning-group-create-version');
                    if (createDunningVersionBtn) {

                        const dunningGroupId = createDunningVersionBtn.dataset.dunningId;
                        const dunningGroupName = createDunningVersionBtn.dataset.dunningGroupName;
                        const dunningGroupPriority = createDunningVersionBtn.dataset.dunningGroupPriority;
                        const versionId = createDunningVersionBtn.dataset.versionId;


                        console.log("dunningGroupId" + dunningGroupId);
                        document.getElementById('dunning-version-form-action-title').innerHTML = "Create";
                        document.getElementById('dunning-version-form-edit-dunning-name').innerHTML = dunningGroupName;
                        document.getElementById('dunning-group-version-dunning-priority-edit').innerHTML = dunningGroupPriority;
                        document.getElementById('dunning-group-id-edit-action').value = "create";
                        document.getElementById('dunning-group-version-dunning-id-edit').value = dunningGroupId;
                        document.getElementById('dunning-group-version-id-edit').value = "";
                        document.getElementById('dunning-group-version-edit').value = "";
                        document.getElementById('dunning-group-version-status-edit').value = 1;
                        document.getElementById('dunning-group-version-remark-edit').value = "";
                        document.getElementById('edit-dunning-group-message').innerHTML = "";
                        document.getElementById('btn-submit-dunning-version-form').disabled = false;


                        const fetchDunningLogicUrl = `${API_BASE}/dunningGroup.php?endpoint=view_dunning_logic&versionId=${versionId}`;
                        const dunningLogicResponse = await fetchAPI(fetchDunningLogicUrl);
                        
                        console.log(dunningLogicResponse);

                        if ( dunningLogicResponse.success ) {
                            resetLogicsValue();
                            fillCriterias(dunningLogicResponse);
                        }

                        document.getElementById('campaign-entry-criteria-container').classList.remove('d-none');
                        document.getElementById('campaign-exit-criteria-container').classList.remove('d-none');
                        dunningGroupVersionTableSection.classList.add("d-none");
                        dunningVersionEditFormSection.classList.remove("d-none")
                    }

                    const btnEditDunningVersion = e.target.closest('.btn-edit-dunning-version');
                    if (btnEditDunningVersion) {

                        
                        const versionId = btnEditDunningVersion.dataset.versionId;
                        const dunningGroupName = btnEditDunningVersion.dataset.dunningGroupName;
                        const dunningGroupId = btnEditDunningVersion.dataset.dunningId;
                        const versionNumber = btnEditDunningVersion.dataset.versionNumber;
                        const versionStatus = btnEditDunningVersion.dataset.versionStatus;
                        const versionRemark = btnEditDunningVersion.dataset.versionRemark;
                        const dunningGroupPriority = btnEditDunningVersion.dataset.dunningGroupPriority;
                        

                        document.getElementById('dunning-version-form-action-title').innerHTML = "Edit";
                        document.getElementById('dunning-group-version-dunning-id-edit').value = dunningGroupId;
                        document.getElementById('dunning-version-form-edit-dunning-name').innerHTML = dunningGroupName;
                        document.getElementById('dunning-group-version-dunning-priority-edit').value = dunningGroupPriority;
                        document.getElementById('dunning-group-id-edit-action').value = "edit";
                        document.getElementById('dunning-group-version-id-edit').value = versionId;
                        document.getElementById('dunning-group-version-edit').value = versionNumber;
                        document.getElementById('dunning-group-version-status-edit').value = versionStatus;
                        document.getElementById('dunning-group-version-remark-edit').value = versionRemark;
                        document.getElementById('edit-dunning-group-message').innerHTML = "";
                        document.getElementById('btn-submit-dunning-version-form').disabled = false;

                        const fetchDunningLogicUrl = `${API_BASE}/dunningGroup.php?endpoint=view_dunning_logic&versionId=${versionId}`;
                        const dunningLogicResponse = await fetchAPI(fetchDunningLogicUrl);
                        console.log(dunningLogicResponse);
                        
                        if ( dunningLogicResponse.success ) {
                            resetLogicsValue();
                            fillCriterias(dunningLogicResponse);
                        }

                        if ( versionStatus == 1 ) { // Not Used
                            document.getElementById('campaign-entry-criteria-container').classList.remove('d-none');
                            document.getElementById('campaign-exit-criteria-container').classList.remove('d-none');
                        }
                        else {
                            document.getElementById('campaign-entry-criteria-container').classList.add('d-none');
                            document.getElementById('campaign-exit-criteria-container').classList.add('d-none');
                        }

                        dunningGroupVersionTableSection.classList.add("d-none");
                        dunningVersionEditFormSection.classList.remove("d-none")

                    }
                })
            }
            
            


            

            // const btnCreateDunningGroup = document.getElementById("btn-create-dunning-group");
            // btnCreateDunningGroup.addEventListener("click", (e) => {
            //     e.preventDefault();
            //     // dunningGroupCreateFormSection.classList.remove("d-none");
            //     dunningGroupSetupSection.classList.add("d-none");
            //     dunningGroupEditFormSection.classList.add("d-none");
            // });

            // const btnCreateDunningGroupFormBack = document.getElementById("btn-create-dunning-group-form-back");
            // btnCreateDunningGroupFormBack.addEventListener("click", (e) => {
            //     e.preventDefault();
            //     // dunningGroupCreateFormSection.classList.add("d-none");
            //     dunningGroupSetupSection.classList.remove("d-none");                
            // });



            const setupTableContainer = document.getElementById('campaign-list-setup-table');
            if (setupTableContainer) {
                setupTableContainer.addEventListener('click', async (e) => {
                
                    const btn = e.target.closest('.btn-edit-campaign');
                    if (btn) {
                        console.log("click btn-edit-campaign");
                        
                        dunningGroupVersionTableSection.classList.add("d-none");
                        dunningVersionEditFormSection.classList.remove("d-none");

                    }
                });
            }

            /* Edit Dunning group version form submit */
            const editDunningVersionForm = document.getElementById('edit-dunning-version-form');
            editDunningVersionForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                const formData = new FormData(editDunningVersionForm);
                
                console.log("Form Data Contents:", Object.fromEntries(formData.entries()));
                console.log(formData);
                console.log(formData.entries());

                // 1. Initialize structured payload base
                const body = {
                    dunningId: formData.get('dunningId'),
                    id: formData.get('id'),
                    version: formData.get('version'),
                    status: formData.get('status'),
                    remark: formData.get('remark'),
                    entryLogics: {}, // Initialize clean nested criteria object
                    exitLogics: {} // Initialize clean nested criteria object
                };


                // 2. Loop through entries to nest entry criteria fields matching criteria[X][Y]
                for (let [key, value] of formData.entries()) {
                    console.log("key:" + key + " value: " + value);
                    // const match = key.match(/^entry\[(\d+)\]\[(\w+)\]$/);
                    const match = key.match(/^entry\[(\d+)\]\[(\w+)\](?:\[(end)\])?$/);
                    if (match) {
                        const index = match[1];
                        const field = match[2];
                        const isEnd = match[3] === 'end';
                        
                        if (!body.entryLogics[index]) {
                            body.entryLogics[index] = {};
                        }

                        if ( field == "value" ) {
                            console.log("check if input element a tomselect: " + key);
                            const element = document.querySelector(`[name="${CSS.escape(key)}"]`);
                            if (element && element.tomSelect) {
                                console.log("element " + index + " is tomselect textfield");
                                value = element.tomSelect.getValue();
                            }
                        }
                        

                        console.log("Entry index: " + index + " field: " + field + " value: " + value);
                        // If the field doesn't exist yet, initialize it as the value

                        if (isEnd) {
                            console.log("isEnd value: " + value);
                            // Ensure the container is an object to hold standard/end properties safely
                            if (typeof body.entryLogics[index][field] !== 'object' || body.entryLogics[index][field] === null) {
                                const existingStart = body.entryLogics[index][field] || "";
                                body.entryLogics[index][field] = { start: existingStart, end: "" };
                            }
                            body.entryLogics[index][field].end = value;
                            console.log(body.entryLogics[index][field].end);
                        } else {
                            // Handle standard fields (and merge into an object if an [end] came first)
                            if (body.entryLogics[index][field] && typeof body.entryLogics[index][field] === 'object') {
                                body.entryLogics[index][field].start = value;
                            } else if (!body.entryLogics[index][field]) {
                                body.entryLogics[index][field] = value;
                            } else {
                                // Append with a comma if it's a multiple select value
                                body.entryLogics[index][field] += `,${value}`;
                            }
                        }

                    }

                    const exitMatch = key.match(/^exit\[(\d+)\]\[(\w+)\](?:\[(end)\])?$/);
                    if (exitMatch) {
                        const index = exitMatch[1];
                        const field = exitMatch[2];
                        const isEnd = exitMatch[3] === 'end';
                        
                        if (!body.exitLogics[index]) {
                            body.exitLogics[index] = {};
                        }

                        console.log("Exit index: " + index + " field: " + field + " value: " + value);
                        // If the field doesn't exist yet, initialize it as the value
                        if (isEnd) {
                            console.log("isEnd value: " + value);
                            // Ensure the container is an object to hold standard/end properties safely
                            if (typeof body.exitLogics[index][field] !== 'object' || body.exitLogics[index][field] === null) {
                                const existingStart = body.entryLogics[index][field] || "";
                                body.exitLogics[index][field] = { start: existingStart, end: "" };
                            }
                            body.exitLogics[index][field].end = value;
                            console.log(body.exitLogics[index][field].end);
                        } else {
                            // Handle standard fields (and merge into an object if an [end] came first)
                            if (body.exitLogics[index][field] && typeof body.exitLogics[index][field] === 'object') {
                                body.exitLogics[index][field].start = value;
                            } else if (!body.exitLogics[index][field]) {
                                body.exitLogics[index][field] = value;
                            } else {
                                // Append with a comma if it's a multiple select value
                                body.exitLogics[index][field] += `,${value}`;
                            }
                        }
                    }                    
                }

                console.log( body.entryLogics );
                let url;
                let keyword;
                if ( formData.get("action") == "edit" ) {
                    url = `${API_BASE}/dunningGroup.php?endpoint=edit_dunning_version`;
                    keyword = "updated";
                }
                else {
                    url = `${API_BASE}/dunningGroup.php?endpoint=add_dunning_version`;
                    keyword = "created";
                }
                const response = await fetchAPI(url, body);
                const responseJson = JSON.parse(response.response);

                const editDunningGroupMessage = document.getElementById('edit-dunning-group-message');
                if (!response.success) {
                    editDunningGroupMessage.innerHTML = "Dunning Group "+keyword+" fail - " + responseJson.error_description;

                    if (keyword == "created") {
                        
                        if (responseJson.error_code != 0 ) {
                            document.getElementById('btn-submit-dunning-version-form').disabled = false;

                            const dunningGroupId = document.getElementById('dunning-group-version-dunning-id-edit');
                            const dunningGroupPrioirty = document.getElementById('dunning-group-version-dunning-priority-edit');
                            const dunningGroupName = document.getElementById('dunning-version-form-edit-dunning-name');

                            await loadDunningVersionTable(dunningGroupId, dunningGroupPriority, dunningGroupName, true);
                        }
                        else {
                            document.getElementById('btn-submit-dunning-version-form').disabled = true;
                        }
                    }
                    
                }
                else {
                    if (responseJson.error_code != 0 ) {
                        editDunningGroupMessage.innerHTML = "Dunning Group "+keyword+" fail - " + responseJson.error_description;
                    }
                    else {
                        editDunningGroupMessage.innerHTML = "Dunning Group "+keyword+" successfully";
                    }
                    document.getElementById('btn-submit-dunning-version-form').disabled = false;
                }


            });
            

        }, 3000);
        
        return html
}