export async function renderPicModal() {

    const html = `
        <div class="modal" id="pic-modal">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                            <h2><span id="pic-modal-title">Add</span></h2>
                    </div>
                    <div class="modal-body">
                        <form id="pic-form">
                            <input type="hidden" name="pic_form_action" id="pic-form-action" value="add"/>
                            <input type="hidden" name="entity_id" id="pic-entity-id" value=""/>
                            <div class="mb-1 field-group">
                                <label>Name</label>
                                <input type="text" name="name" id="pic-form-name"/>
                            </div>
                            <div class="mb-1 field-group">
                                <label>Full Name</label>
                                <input type="text" name="full_name" id="pic-form-full-name"/>
                            </div>
                            <div class="mb-1 field-group">
                                <label>Email</label>
                                <input type="text" name="email" id="pic-form-email"/>
                            </div>
                            <div class="mb-1 field-group">
                                <label>Phone</label>
                                <input type="text" name="phone" id="pic-form-phone"/>
                            </div>
                            <div class="error-message" id="pic-modal-message"></div>
                            <div>
                                <button type="submit" class="btn btn-primary" id="btn-pic-form-submit">Submit</button>
                                <button type="button" data-bs-dismiss="modal" class="btn btn-primary" >Close</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(function(){
        
    }, 500);
        

    return html;
}