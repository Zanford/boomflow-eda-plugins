# Offline Tcl 8.6 regression. No Capture process or project is used.
package require json
package require json::write
namespace eval ::BoomFlowPlugin {
    proc shouldCancel {} {return 0}
    proc jsonString {s} {return [::json::write string $s]}
    proc jsonObject {kv} {return [::json::write object {*}$kv]}
    proc jsonArray {items} {return [::json::write array {*}$items]}
    proc ok {{data null}} {return $data}
}
namespace eval ::BoomFlowCapture {
    proc isNullLike {s} {expr {$s eq ""}}
    proc tryGetObjectName {s} {return $s}
}
proc GetActivePMDesign {} {return "Demo.dsn"}
proc capGetDRCConfigData {} {return $::config}
proc capSaveDRCConfigData {s} {if {!$::reject} {set ::config $s}}
proc capUpdateOnlineDrcState {n} {set ::online $n}
proc capIsOnlineDrcEnabled {} {return $::online}
proc checkResult {value} {if {!$value} {error "Check failed"}}
set config {{"DesignPath":"Demo.dsn","RunOnlineRules":"1","RunElectricRuleFloatingPins":"1","RunPhysicalReports":"1","IgnoreWarnings":"","CustomElectricalDRC":""}}
set online 1
set reject 0
source -encoding utf-8 [file join [file dirname [info script]] .. plugins zanford.schematic-quick-tools tcl bridge.tcl]
namespace eval ::BoomFlowPlugin::zanford_schematic_quick_tools {
    proc patchSettings {fields} {
        set request [::json::write object expectedPath {"Demo.dsn"} revision [str [drcRevision $::config]] settings $fields]
        return [config [list path Demo.dsn action settings options $request]]
    }
    checkResult [expr {[paletteReplace {RGB(98, 0, 13), FALSE} "#0011ff"] eq "RGB(0, 17, 255), FALSE"}]
    checkResult [catch {paletteReplace {RGB(0, 1, 2), TRUE} "#invalid"}]
    checkResult [catch {patchSettings {{"DesignPath":"Other.dsn"}}}]
    checkResult [catch {patchSettings {{"CustomElectricalDRC":"unknown"}}}]
    checkResult [catch {patchSettings {{"IgnoreWarnings":"ORCAP-0"}}}]
    set result [::json::json2dict [patchSettings {{"RunOnlineRules":"0","RunPhysicalReports":"0","IgnoreWarnings":"ORCAP-1589"}}]]
    checkResult [expr {!$::online}]
    checkResult [expr {[dict get $result config IgnoreWarnings] eq "ORCAP-1589"}]
    checkResult [expr {[dict get $result config RunElectricRuleFloatingPins] eq "1"}]
    set before $::config
    set ::reject 1
    checkResult [catch {patchSettings {{"RunOnlineRules":"1","RunPhysicalReports":"1"}}}]
    checkResult [expr {$::config eq $before && !$::online}]
    set ::DboSession_s_pDboSession active
    proc ::BoomFlowCapture::getSharedDboState {} {return shared}
    proc ::BoomFlowCapture::getActiveDesignObject {session state} {return selected.dsn}
    checkResult [expr {[design] eq "selected.dsn"}]
    checkResult [catch {config [list action flags path selected.dsn online 0]}]
    unset ::DboSession_s_pDboSession
    proc ::BoomFlowCapture::makeUntrackedCString {s} {return [list $s 1]}
    proc ::BoomFlowCapture::deleteUntrackedCString {s owned} {set ::released $owned}
    proc ::mockSheet {method page value} {error "test rename failure"}
    checkResult [catch {pageName ::mockSheet old next}]
    checkResult $::released
    set matrix {}
    foreach k [drcMatrixKeys] {dict set matrix $k [lrepeat 16 -]}
    checkResult [expr {[dict size [::json::json2dict [drcMatrixJson $matrix]]]==16}]
    dict set matrix IN_PIN [lreplace [dict get $matrix IN_PIN] 4 4 E]
    checkResult [catch {drcMatrixJson $matrix}]
}
puts "Schematic Quick Tools: native options, rollback, palette and ERC checks passed"
