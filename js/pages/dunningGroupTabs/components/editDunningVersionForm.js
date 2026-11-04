import { fetchAPI } from '../../../api/fetch-api.js';
import { API_BASE } from '../../../config.js';
import TomSelect from 'tom-select';


export async function renderEditDunningVersionForm() {

    const type = "Dunning";
    const body = {
        type
    };

    const url = `${API_BASE}/getMapping.php`;
    const DunningJson  = await fetchAPI(url, body);
    const dunningOperators  = DunningJson.OPERATORS;
    const dunningCriteria = DunningJson.CRITERIA;
    const dunningStatus = DunningJson.DunningVersion.Status;
    const dunningNPSI = DunningJson.NPSI;

    const tomSelectInstances = new Map();

    let statusOptions = Object.values(dunningStatus).map(status => `
            <option value="${status.ID}">${status.DISPLAY}</option>
        `).join('');



    let operatorOptions = Object.values(dunningOperators).map(operator => `
            <option value="${operator.ID}">${operator.DISPLAY}</option>
        `).join('');

    let npsiOptions = Object.values(dunningNPSI).map(status => `
        <option value="${status.ID}">${status.DISPLAY}</option>
    `).join('');


    // Cleaned up template function to generate criteria HTML dynamically
    function generateCriteriaHtml(dunningCriteria, dunningOperators, prefix = 'criteria') {
        return Object.values(dunningCriteria).map(criteria => `
            <div class="row criteria-row mb-1" data-id="${criteria.ID}">
                <div class="col-1 d-flex align-items-center">
                    <input type="checkbox" class="crit-enable-checkbox 222" name="${prefix}[${criteria.ID}][enable]" id="${prefix}-crit-${criteria.ID}"/>
                </div>
                <div class="col-2 d-flex align-items-center">
                    ${criteria.DISPLAY} 
                </div>
                <div class="col-3 d-flex align-items-center">
                    <!-- FIXED: Merged duplicate class attributes -->
                    <select class="form-control crit-operators-select ${criteria.VARTYPE}" name="${prefix}[${criteria.ID}][option]" id="${prefix}-crit-${criteria.ID}-option">
                        <option value="">-- Select operator --</option>
                        ${criteria.ALLOWED_OPERATOR ? criteria.ALLOWED_OPERATOR.map(opt => {
                            const obj = Object.values(dunningOperators).find(s => s.ID === Number(opt));
                            const display = obj ? obj.DISPLAY : opt;

                            return `<option value="${opt}">${display}</option>`
                        }).join('') : ''}
                    </select>
                </div>
                <div class="col-3 value-column">
                    ${criteria.VARTYPE === "SELECTION" ? `
                        <select multiple class="criteria-values criteria-values-selection form-control no-add" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">
                            <option value="">-- Select option --</option>
                            ${criteria.SELECTION ? criteria.SELECTION.map(opt => `
                                <option value="${opt.ID}">${opt.DISPLAY || opt.ID}</option>
                            `).join('') : ''}
                        </select>
                    ` : criteria.VARTYPE === "MULTI_SELECTION" ? `
                        <select multiple class="criteria-values  criteria-values-selection form-control no-add" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">
                            <option value="">-- Select option --</option>
                            ${criteria.SELECTION ? criteria.SELECTION.map(opt => `
                                <option value="${opt.ID}">${opt.DISPLAY || opt.ID}</option>
                            `).join('') : ''}
                        </select>
                    ` : criteria.VARTYPE === "BOOLEAN" ? `
                        <select class="form-control criteria-values" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">
                            <option value="">-- Select --</option>
                            <option value="1">Yes</option>
                            <option value="0">No</option>
                        </select>
                    ` : criteria.VARTYPE === "DATE" ? `
                        <input type="date" class="criteria-values-date form-control" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">

                    ` : criteria.VARTYPE === "NUMERIC" ? `
                        <select step="any" class="criteria-values-number form-control" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">
                        </select>
                    ` : `
                        <input type="text" class="form-control criteria-values-normal" name="${prefix}[${criteria.ID}][value]" id="${prefix}-crit-${criteria.ID}-value">

                    `}

                </div>

                <div class="col-3 value-end-column">
                    ${criteria.VARTYPE === "SELECTION" ? `
                        
                    ` : criteria.VARTYPE === "MULTI_SELECTION" ? `
                        
                    ` : criteria.VARTYPE === "BOOLEAN" ? `
                        
                    ` : criteria.VARTYPE === "DATE" ? `
                        <input type="date" class="criteria-values-date-end form-control end-value d-none" name="${prefix}[${criteria.ID}][value][end]" id="${prefix}-crit-${criteria.ID}-end-value">
                    ` : criteria.VARTYPE === "NUMERIC" ? `

                        <input type="number" step="any" class="criteria-values-number-end end-value form-control d-none" name="${prefix}[${criteria.ID}][value][end]" id="${prefix}-crit-${criteria.ID}-end-value">
                    ` : `

                        <input type="text" class="criteria-values-normal-end end-value form-control d-none" name="${prefix}[${criteria.ID}][value][end]" id="${prefix}-crit-${criteria.ID}-end-value">
                    `}
                </div>
        </div>
        `).join('');
    }
//criteria-values
    const criteriaEntryOptions = generateCriteriaHtml(dunningCriteria,  dunningOperators, 'entry');
    const criteriaExitOptions = generateCriteriaHtml(dunningCriteria,  dunningOperators, 'exit');


    const html = `
        <div class="edit-dunning-version-form-container">
            <div class="row">
                <div class="card">
                    <div class="card-body">
                        <h2><span id="dunning-version-form-action-title"></span> Dunning Group Version</h2>
                        <div class="mb-3">Dunning Group: <strong id="dunning-version-form-edit-dunning-name"></strong></div>

                        <form id="edit-dunning-version-form">
                            <input type="hidden" name="priority" id='dunning-group-version-dunning-priority-edit' value=''/>
                            <input type="hidden" name="dunningId" id='dunning-group-version-dunning-id-edit' value=''/>
                            <input type="hidden" name="id" id='dunning-group-version-id-edit' value=''/>
                            <input type="hidden" name="action" id='dunning-group-id-edit-action' value=''/>
                            <div class="col-6">
                                <div class="mb-1 field-group">
                                    <label>Version</label>
                                    <input type="number" name='version' id='dunning-group-version-edit'>
                                </div>

                                <div class="mb-1 field-group">
                                    <label>Status</label>
                                    <select id="dunning-group-version-status-edit" name="status">
                                        <option value="">-- Select Status --</option>
                                        ${statusOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Remark</label>
                                    <input type="text" name='remark' id='dunning-group-version-remark-edit'>
                                </div>
                            </div>

                            <div id="campaign-entry-criteria-container" class="campaign-criterias col-12 d-none mb-1" >
                                <div class="row">
                                    <div class="col-12">
                                        <h3>Choose entry criteria for all selected conditions met (AND)</h3>
                                    </div>
                                    <div class="col-8">
                                        ${criteriaEntryOptions }
                                    </div>
                                </div>
                            </div>

                             <div id="campaign-exit-criteria-container" class="campaign-criterias col-12 d-none mb-1" >
                                <div class="row">
                                    <div class="col-12">
                                        <h3>Choose exit criteria for all selected conditions met (OR)</h3>
                                    </div>
                                    <div class="col-8">
                                        ${criteriaExitOptions}
                                    </div>
                                </div>
                            </div>

                            <div id="edit-dunning-group-message" class="mb-3 error-message"></div>

                            <div>
                                <input type="submit" class="btn btn-primary" id="btn-submit-dunning-version-form">
                                <button type="button" class="btn btn-secondary" id="btn-criteria-form-back">Back</button>
                            </div>   
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(function(){
        // const critOperatorsSelect = document.querySelectorAll('.crit-operators-select');
        // critOperatorsSelect.forEach(el => {
        //     el.trigger("change");
        // });
        
        const criteriaValuesFields = document.querySelectorAll(".criteria-values");
        criteriaValuesFields.forEach(el => {
            let create = true;
            if ( el.classList.contains("no-add") ) {
                create = false;
            }
            

            new TomSelect(el, {
                create: create, 
                sortField: {
                    field: 'text',
                    direction: 'asc',
                   
                },
                createOnBlur: true
            });
        });

        const selectDunningGroupVersionStatus = document.getElementById('dunning-group-version-status-edit');
        const campaignEntryCriteriaContainer = document.getElementById('campaign-entry-criteria-container');
        const campaignExitCriteriaContainer = document.getElementById('campaign-exit-criteria-container');
        selectDunningGroupVersionStatus.addEventListener('change', (e) => {
            const selectedValue = e.target.value;
            console.log(selectedValue);

            if (selectedValue == "1") {
                campaignEntryCriteriaContainer.classList.remove("d-none");
                campaignExitCriteriaContainer.classList.remove("d-none");
            }
            else {
                campaignEntryCriteriaContainer.classList.add("d-none");
                campaignExitCriteriaContainer.classList.add("d-none");
            }
        })

        const btnCriteriaFormBack = document.getElementById("btn-criteria-form-back");
        const dunningGroupVersionTableSection = document.getElementById('dunning-group-version-table-section');
        const dunningVersionEditFormSection = document.getElementById('dunning-version-edit-form-section');

        btnCriteriaFormBack.addEventListener("click", async(e) => {
            e.preventDefault();
            dunningGroupVersionTableSection.classList.remove("d-none");
            dunningVersionEditFormSection.classList.add("d-none");

            // const dunningGroupId = document.getElementById("dunning-group-version-dunning-id-edit").value;
            // const dunningGroupPriority = document.getElementById("dunning-group-version-dunning-priority-edit").value;
            // const dunningGroupName = document.getElementById("dunning-version-form-edit-dunning-name").textContent;

            // await loadDunningVersionTable(dunningGroupId, dunningGroupPriority, dunningGroupName, true);
        });

        

        const critOperatorsSelect = document.querySelectorAll('.crit-operators-select');
        critOperatorsSelect.forEach(el => {
            el.addEventListener('change', async (e) => {
                console.log("crit-operators-select change");
                const row = el.closest('.row'); // Cleanest way to get the parent row wrapper
                
                // Target the outer container column first
                const valuesColumn = row.querySelector('.value-column');
                
                if (!valuesColumn) return;

                // Target the actual target field inside it (input or select)
                const criteriaValuesEle = valuesColumn.querySelector('input, select');
                if (!criteriaValuesEle) return;

                console.log(el.value);
                // Safely manage your custom style class flag
                
                /* Hide value end input by default */
                const valuesEndColumn = row.querySelector('.value-end-column');
                let endDefaultValue;
                if (valuesEndColumn) {
                    const criteriaValuesEndEle = valuesEndColumn.querySelector('input');
                    if (criteriaValuesEndEle) {
                        criteriaValuesEndEle.classList.add('d-none');
                        endDefaultValue = criteriaValuesEndEle.value;
                        criteriaValuesEndEle.value  = "";
                    }
                }

                if (el.value === "1" || el.value === "2") {     //Include  || Exclude
                    criteriaValuesEle.classList.add('criteria-values');
                    
                    // Generate or capture unique identifier mapping for Tom Select
                    const inputId = criteriaValuesEle.id || criteriaValuesEle.name;

                    
                    if (criteriaValuesEle.tomselect) { 
                        // Already initialized: update to multi-select
                        console.log("Already initialized: update to multi-select");
                        let tsInstance = criteriaValuesEle.tomselect;
                        tsInstance.destroy();

                        let tomSelectCreate = false
                        if (criteriaValuesEle.classList.contains("criteria-values-number")){
                            console.log("set tomselect create to true");
                            tomSelectCreate = true;
                        }

                        tsInstance = new TomSelect(criteriaValuesEle, {
                            plugins: ['remove_button'],
                            create: tomSelectCreate,
                            persist: false,
                            placeholder: 'Input Values...',
                            maxItems: null,
                            createOnBlur: true
                        });

                        // // 1. Reconfigure settings for unlimited selections
                        // tsInstance.settings.maxItems = null;

                        // // 2. Safely apply the multiple attributes to original inputs
                        // tsInstance.input.setAttribute('multiple', 'multiple');

                        // // 3. Manually toggle layout styles from 'single' to 'multi'
                        // tsInstance.control.classList.add('multi');
                        // tsInstance.control.classList.remove('single');

                        // // 4. Force Tom Select to update input boundaries and sync state
                        // tsInstance.refreshState();
                        // tsInstance.refreshOptions(false);
                        // tsInstance.clearCache();
                        // tsInstance.sync();
                    }
                    
                    else if (!tomSelectInstances.has(inputId)) {
                        console.log ("init tomselectInstances after select include/exclude");

                    
                        const tsInstance = new TomSelect(criteriaValuesEle, {
                            plugins: ['remove_button'],
                            create: true,
                            persist: false,
                            placeholder: 'Input Values...',
                            createOnBlur: true
                        });
                        tomSelectInstances.set(inputId, tsInstance);
                        
                    }

                    
                }

                else if ( el.value === "8" ) { // In Between

                    // convert the field to a normal field
                    criteriaValuesEle.classList.remove('criteria-values');
                    const inputId = criteriaValuesEle.id || criteriaValuesEle.name;
                    if (tomSelectInstances.has(inputId)) {
                        const tsInstance = tomSelectInstances.get(inputId);
                        tsInstance.destroy();
                        tomSelectInstances.delete(inputId);
                    }

                    
                    if (valuesEndColumn) {
                        const criteriaValuesEndEle = valuesEndColumn.querySelector('input');
                        if (criteriaValuesEndEle) {
                            criteriaValuesEndEle.classList.remove('d-none');
                            criteriaValuesEndEle.value = endDefaultValue;
                        }
                    }

                }
                else {

                    // convert the field to a normal field
                    criteriaValuesEle.classList.remove('criteria-values');
                    const inputId = criteriaValuesEle.id || criteriaValuesEle.name;

                    if (criteriaValuesEle.classList.contains('criteria-values-selection') || criteriaValuesEle.classList.contains('criteria-values-number')) {      // Already Tomselect
                        let tsInstance = criteriaValuesEle.tomselect;
                        if (tsInstance) {
                            tsInstance.destroy();
                        }
                        let tomSelectCreate = false;
                        if (criteriaValuesEle.classList.contains("criteria-values-number")){
                            console.log("set tomselect create to true");
                            tomSelectCreate = true;
                        }
                        
                        tsInstance = new TomSelect(criteriaValuesEle, {
                            // plugins: ['remove_button'],
                            create: tomSelectCreate,
                            persist: false,
                            placeholder: 'Input Values...',
                            maxItems: 1,
                            createOnBlur: true
                        });
                        
                        // tsInstance.settings.maxItems = 1;
                        // tsInstance.input.removeAttribute('multiple');
                        // // Refresh options if necessary
                        // tsInstance.refreshOptions(false);
                        // tsInstance.sync();
                    }
                    
                    else if (tomSelectInstances.has(inputId)) {
                        const tsInstance = tomSelectInstances.get(inputId);
                        tsInstance.destroy();
                        tomSelectInstances.delete(inputId);
                    }
                }
            });
        });



    }, 5000)

    return html;
};
