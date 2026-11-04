<?php

include_once('config.php');
require_once "../lib/auth.php";
require_once "../lib/ProxyClient.php";
require_once    '../lib/classes/ConstMapping.php';

$endpoint = $_GET['endpoint'] ?? '';
$client = new ProxyClient();


switch ($endpoint) {
    case "list_solicitor";

        // $input = json_decode(file_get_contents('php://input'), true);
            
        $data = [
            "action" => "list",
    
        ];
        echo $client->get("/dunningcampaign/solicitor_manage.php", $token, $data, true);
        break;

    case "add_solicitor";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "add",
            "solicitor_code" => $input["solicitor_code"],
            "solicitor_name" => $input["solicitor_name"],
            "solicitor_brn" => $input["solicitor_brn"],
            "nod_email" => $input["nod_email"],
            "contact_name" => $input["contact_name"],
            "contact_phone1" => $input["contact_phone1"],
            "contact_phone2" => $input["contact_phone2"],
            "contact_email" => $input["contact_email"],
            "contact_fax" => $input["contact_fax"],
            "contact_address" => $input["contact_address"],
            "status" => $input["status"],
            "bank_guarantee_end_date" => $input["bank_guarantee_end_date"],

        ];
        echo $client->post("/dunningcampaign/solicitor_manage.php", $token, $data, true);
        break;

    case "edit_solicitor";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "edit",
            "solicitor_id" => $input["solicitor_id"],
            "solicitor_code" => $input["solicitor_code"],
            "solicitor_name" => $input["solicitor_name"],
            "solicitor_brn" => $input["solicitor_brn"],
            "nod_email" => $input["nod_email"],
            "contact_name" => $input["contact_name"],
            "contact_phone1" => $input["contact_phone1"],
            "contact_phone2" => $input["contact_phone2"],
            "contact_email" => $input["contact_email"],
            "contact_fax" => $input["contact_fax"],
            "contact_address" => $input["contact_address"],
            "status" => $input["status"],
            "bank_guarantee_end_date" => $input["bank_guarantee_end_date"],

        ];
        echo $client->post("/dunningcampaign/solicitor_manage.php", $token, $data, true);
        break;

    case "View_solicitor";

        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "view",
            "solicitor_id" => $input["solicitorId"],
        ];
        echo $client->get("/dunningcampaign/solicitor_manage.php", $token, $data, true);
        break;

    default:
        http_response_code(404);
        echo json_encode([
            "error" => "Unknown endpoint 2"
        ]);
}