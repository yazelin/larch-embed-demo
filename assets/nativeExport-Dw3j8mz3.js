import{aiDisclosureText as Q}from"./aiDisclosure-C0gTCIb-.js";import{d as F}from"./browserDownload-CQ3nmHki.js";import{d as ce,z as H,l as Se,b as W,c as O,a as _e,u as S,s as Ce,e as le,f as ke,g as be,S as Ie,m as Ne,r as U,h as $e,t as Re,i as Oe,p as Te,j as ue,k as Le}from"./exporters-DXSl1I7g.js";import{a as De}from"./projectCover-DkmUs0xq.js";import{E as ve}from"./stage-D0VT5eBG.js";import"./assetPacks-BAknoyN6.js";import"./assetPackBasics-_dd1D0OW.js";import"./assetPackCategories-Cfamh9_H.js";import"./builtInPropThumbnails.generated-BXF5bEFu.js";import"./akarionMedia-VuQ8yJcu.js";import"./assetLicenses-0Qd4noRF.js";import"./dialogueThemes-CZ2X9kUL.js";import"./live2d-Bt1WlY5L.js";import"./preload-helper-BXl3LOEh.js";import"./mediaProxy-L28bSEXy.js";import"./meshAvatarUrl-kr3S-5dS.js";import"./live2dOfficialPack-WUm9YuU9.js";import"./spineOfficialPack-afnLfy9k.js";import"./rpgMusic-ZmPlUQX5.js";import"./newAssetPacks-CDkb9xEO.js";import"./playerDefaults-Df-5u9Dz.js";import"./store-CCBkt86H.js";import"./rpg-core-Ds8S2f30.js";import"./react-core-jWDLO6FB.js";import"./localWorkspaceRoute-D5isN7fO.js";import"./larch-math-DJle6MD3.js";import"./storyFlow-Dd_s89jg.js";import"./builtInPlugins-BQIp6NF8.js";import"./pluginManifest-CEm2vYS4.js";import"./pluginCategories-B1BecukS.js";import"./plugin-D4kSgnXx.js";import"./gameLang-DiZQPQo5.js";import"./tabSyncDraft-mD0zmfZV.js";import"./compression-NJe3JlLV.js";import"./desktopApp-ubqNddH6.js";import"./rpgSheet-Boa3wbMM.js";import"./plugins-hzMjA3HW.js";import"./icons-landing-BqMW6mY9.js";import"./icons-DXqDDYxY.js";import"./paidBasics-Dea78smf.js";import"./importedNodes-BqJ3RpA-.js";import"./portraitSets-DfrmYCb7.js";import"./persistence-PIh-Uwce.js";import"./desktopMedia-C2WUyVqD.js";import"./mediaUpload-DN9FiyKf.js";import"./mediaUploadLimits-pYIaqaNj.js";import"./uiSkills-DefVwsQp.js";import"./billingStatus-dyVerBTO.js";import"./pluginStorage-DPJEDr-S.js";import"./historyBudget-CzeRFNdK.js";import"./activeProject-DfdF_C9Y.js";import"./dataUrl-D4X8Lklm.js";import"./backgroundShade-BWN4KWt-.js";import"./inGameLanguage-Cu5nT4B3.js";import"./statusBarCss-BpdSN3-f.js";import"./rpgL10n--10pzx_3.js";import"./sceneL10n-B0WsoBvh.js";import"./playOnce-Dmdw2NIJ.js";import"./playerAudio-DvIzRN7h.js";import"./mediaCors-DWNSF7oj.js";import"./cursorThemes-DeKjtreN.js";import"./interfaceAssets-Dw_be9BF.js";import"./pixelFxInfo-BsD11Ef1.js";import"./pluginStudioTools-XJQgFBPJ.js";import"./stageGroups-DpHuZxuj.js";import"./inventoryLibrary-JIgAOZtn.js";import"./rpgLibrary-BWGbw72f.js";import"./rpg-skill-gates-DpFWxWZK.js";import"./inventoryInstantCards-BrTnBdkY.js";import"./cursorLeaves-CaARTwOm.js";import"./stageText-2VUuXePA.js";import"./miniGameCameraPanel-kGy8jpal.js";import"./stageTyping-_tIYAq32.js";import"./stageModel-DSAO8nCK.js";import"./onlineConfig-B2TXraHf.js";import"./rpgOnlineCore-D2T9e4VE.js";import"./resume-CYDRLlqI.js";import"./boards-B40Prr2L.js";import"./webGameCard-lImut7ev.js";import"./projectVariableRefs-CdrjaJRg.js";import"./runtimeHost-BdK5_LN6.js";import"./doc-BE-rXi3d.js";import"./hostLite-BwbIcKIC.js";import"./formShapes-DbyZDIZm.js";import"./builtInUrl-DPHXlvdF.js";import"./heroMeta-DJiCi_gz.js";import"./eventVideo-kROQkbjJ.js";import"./gameCard-BpGBdoBn.js";import"./rpgPixelFx-C1M4xldZ.js";import"./VideoPlayback-DzKlJM_t.js";import"./videoPlayback-D2B6ls3B.js";import"./clickAudio-CAPCQuyI.js";import"./pluginReplay-CDawTPrJ.js";const Be=`// Larch 遊戲的 iOS／iPadOS 播放器。
//
// 遊戲本體是同一個資料夾裡的 game.html（Larch 匯出時已經把圖、音樂、字型都放進去了），
// 這支程式只負責開一個全螢幕的 WKWebView 播放它，並把網頁的對話框、外部連結接到系統上。
// 一般不需要改這個檔；要換遊戲內容，回 Larch 重新匯出，再用新的 game.html 蓋掉舊的即可。

import AVFoundation
import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        // 遊戲有配樂與配音：靜音開關打開時也照樣出聲，跟一般的遊戲 App 一樣。
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default)
        return true
    }

    func application(_ application: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        window.backgroundColor = .black
        window.rootViewController = GameViewController()
        window.makeKeyAndVisible()
        self.window = window
    }
}

final class GameViewController: UIViewController, WKNavigationDelegate, WKUIDelegate {
    private var webView: WKWebView?

    private var gameName: String {
        let info = Bundle.main.infoDictionary ?? [:]
        return (info["CFBundleDisplayName"] as? String) ?? (info["CFBundleName"] as? String) ?? "Larch"
    }

    private var zh: Bool {
        ((Bundle.main.object(forInfoDictionaryKey: "LarchLocale") as? String) ?? Locale.preferredLanguages.first ?? "zh").lowercased().hasPrefix("zh")
    }

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    // 畫面邊緣的滑動先交給遊戲；要叫出系統的控制中心或回主畫面，再滑一次就好。
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    override func loadView() {
        let configuration = WKWebViewConfiguration()
        configuration.allowsInlineMediaPlayback = true
        // 標題畫面的配樂要一打開就響，不能等玩家先點一下。
        configuration.mediaTypesRequiringUserActionForPlayback = []
        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.isOpaque = false
        webView.backgroundColor = .black
        webView.scrollView.backgroundColor = .black
        webView.scrollView.isScrollEnabled = false
        webView.scrollView.bounces = false
        webView.allowsLinkPreview = false
        webView.navigationDelegate = self
        webView.uiDelegate = self
        view = webView
        self.webView = webView
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        guard let page = Bundle.main.url(forResource: "game", withExtension: "html") else {
            showMessage(zh ? "找不到遊戲檔案 game.html。請回 Larch 重新匯出。" : "game.html is missing. Export the game from Larch again.")
            return
        }
        webView?.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
    }

    private func showMessage(_ text: String) {
        let label = UILabel()
        label.text = text
        label.textColor = .white
        label.numberOfLines = 0
        label.textAlignment = .center
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)
        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            label.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            label.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, constant: -48),
        ])
    }

    // MARK: - 遊戲裡的外部連結交給 Safari，不要把遊戲本身換掉

    private func isExternal(_ url: URL) -> Bool {
        ["http", "https", "mailto", "tel"].contains(url.scheme?.lowercased() ?? "")
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        // 只攔主畫面：iframe 裡的網頁（例如嵌入的影片）照常載入。
        if let url = navigationAction.request.url, isExternal(url), navigationAction.targetFrame?.isMainFrame ?? true {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, isExternal(url) { UIApplication.shared.open(url) }
        return nil
    }

    /// 網頁內容的程序被系統收掉時（記憶體吃緊最常見）重新載入，而不是留一個全黑的畫面。
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }

    // MARK: - alert／confirm／prompt：WKWebView 不實作就會直接吞掉

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let alert = UIAlertController(title: gameName, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: zh ? "好" : "OK", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let alert = UIAlertController(title: gameName, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: zh ? "取消" : "Cancel", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: zh ? "好" : "OK", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        let alert = UIAlertController(title: gameName, message: prompt, preferredStyle: .alert)
        alert.addTextField { field in field.text = defaultText }
        alert.addAction(UIAlertAction(title: zh ? "取消" : "Cancel", style: .cancel) { _ in completionHandler(nil) })
        alert.addAction(UIAlertAction(title: zh ? "好" : "OK", style: .default) { _ in completionHandler(alert.textFields?.first?.text) })
        present(alert, animated: true)
    }
}
`,Pe=`#!/bin/sh
# Larch 遊戲的 Linux 啟動程式 / Larch game launcher for Linux.
#
# 用這台電腦上的瀏覽器把同一個資料夾裡的 game.html 開成獨立的遊戲視窗：
# 先找 Chrome／Chromium／Edge／Brave／Vivaldi（App 模式，沒有網址列），再找 Firefox，
# 最後交給預設瀏覽器。存檔跟著瀏覽器的資料放在 ~/.local/share/larch-games/ 底下。
#
# Opens game.html (next to this script) as its own window with a browser installed on this
# computer: Chrome/Chromium/Edge/Brave/Vivaldi in app mode first, then Firefox, then the
# default browser. Saves live with that browser's data under ~/.local/share/larch-games/.
#
#   ./play.sh               開始遊戲 / play
#   ./play.sh --install     加到應用程式選單 / add to the applications menu
#   ./play.sh --uninstall   從選單移除 / remove from the menu

set -u
GAME_ID="__LARCH_GAME_ID__"

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P) || exit 1
page="$here/game.html"
data="\${XDG_DATA_HOME:-$HOME/.local/share}"

say() {
  printf '%s\\n' "$1" >&2
  # 從檔案管理員按兩下開的時候沒有終端機，錯誤要用視窗講。
  if command -v zenity >/dev/null 2>&1; then zenity --error --no-wrap --text="$1" >/dev/null 2>&1
  elif command -v kdialog >/dev/null 2>&1; then kdialog --error "$1" >/dev/null 2>&1
  fi
}

if [ ! -f "$page" ]; then
  say "找不到 game.html：請把整個資料夾一起解壓縮。 / game.html is missing: extract the whole folder."
  exit 1
fi

menu_entry="$data/applications/larch-$GAME_ID.desktop"
case "\${1:-}" in
  --install)
    mkdir -p "$data/applications" || exit 1
    name=$(sed -n 's/^Name=//p' "$here"/*.desktop 2>/dev/null | head -n 1)
    # .desktop 的 Exec 欄位：雙引號裡的 " \` $ \\ 要跳脫，整個值再把反斜線加倍，% 寫成 %%。
    exec_path=$(printf '%s' "$here/play.sh" | sed -e 's/\\\\/\\\\\\\\\\\\\\\\/g' -e 's/["\`$]/\\\\\\\\&/g' -e 's/%/%%/g')
    {
      printf '[Desktop Entry]\\nType=Application\\nVersion=1.0\\n'
      printf 'Name=%s\\n' "\${name:-Larch Game}"
      printf 'Comment=Made with Larch\\n'
      printf 'Exec="%s"\\n' "$exec_path"
      printf 'Icon=%s\\n' "$here/icon.png"
      printf 'Terminal=false\\nCategories=Game;\\nStartupWMClass=larch-%s\\n' "$GAME_ID"
    } > "$menu_entry" || exit 1
    chmod +x "$menu_entry" 2>/dev/null
    printf '已加到應用程式選單 / Added to the applications menu: %s\\n' "$menu_entry"
    exit 0
    ;;
  --uninstall)
    rm -f "$menu_entry"
    printf '已從應用程式選單移除 / Removed from the applications menu.\\n'
    exit 0
    ;;
esac

# file:// 網址：除了英數與 - . _ ~ / 以外的位元組一律寫成 %XX（中文資料夾名稱、空白都要）。
url="file://"
for byte in $(printf '%s' "$page" | od -An -v -tx1); do
  case "$byte" in
    2[d-f]|3[0-9]|4[1-9a-f]|5[0-9a]|5f|6[1-9a-f]|7[0-9a]|7e) url="$url$(printf '%b' "\\\\0$(printf '%o' "0x$byte")")" ;;
    *) url="$url%$byte" ;;
  esac
done

# 找到第一個就 exec 過去：遊戲視窗接手這個程序，後面的瀏覽器都不會再試。
# shellcheck disable=SC2093
for browser in google-chrome-stable google-chrome chromium chromium-browser microsoft-edge-stable microsoft-edge brave-browser brave vivaldi-stable vivaldi; do
  path=$(command -v "$browser" 2>/dev/null) || continue
  case "$path" in
    # snap 版的瀏覽器只能寫自己的資料夾。
    /snap/*) profile="$HOME/snap/\${path##*/}/common/larch-games/$GAME_ID" ;;
    *) profile="$data/larch-games/$GAME_ID/browser" ;;
  esac
  mkdir -p "$profile" 2>/dev/null
  exec "$path" --app="$url" --user-data-dir="$profile" --class="larch-$GAME_ID" \\
    --no-first-run --no-default-browser-check --autoplay-policy=no-user-gesture-required --window-size=1280,760
done

if command -v flatpak >/dev/null 2>&1; then
  for app in com.google.Chrome org.chromium.Chromium com.microsoft.Edge com.brave.Browser; do
    if flatpak info "$app" >/dev/null 2>&1; then
      exec flatpak run "$app" --app="$url" --no-first-run --no-default-browser-check --autoplay-policy=no-user-gesture-required
    fi
  done
fi

# shellcheck disable=SC2093
for browser in firefox firefox-esr librewolf; do
  path=$(command -v "$browser" 2>/dev/null) || continue
  exec "$path" --new-window "$url"
done
if command -v flatpak >/dev/null 2>&1 && flatpak info org.mozilla.firefox >/dev/null 2>&1; then
  exec flatpak run org.mozilla.firefox --new-window "$url"
fi

if command -v xdg-open >/dev/null 2>&1; then exec xdg-open "$page"; fi
say "找不到瀏覽器：請安裝 Chrome 或 Firefox，或直接用瀏覽器打開 game.html。 / No web browser found: install Chrome or Firefox, or open game.html in a browser."
exit 1
`,xe=26,Ue=35,Me=36,Fe={35:"15",36:"16"},K="http://schemas.android.com/apk/res/android",Ge={theme:16842752,label:16842753,icon:16842754,name:16842755,exported:16842768,screenOrientation:16842782,configChanges:16842783,drawable:16843161,minSdkVersion:16843276,versionCode:16843291,versionName:16843292,targetSdkVersion:16843376,allowBackup:16843392,hardwareAccelerated:16843475,isGame:16843764,roundIcon:16844076,appCategory:16844101,compileSdkVersion:16844146,compileSdkVersionCodename:16844147,enableOnBackInvokedCallback:16844396},Ve=16974122,We=1342242815,Xe=6,Ye=7,ze=1,je=2,He=3,Ke=256,qe=257,Je=258,Ze=259,Qe=384,et=512,tt=513,nt=514,at=1,de=3,it=16,rt=17,ot=18;class R{chunks=[];size=0;bytes(t){return this.chunks.push(t),this.size+=t.length,this}u8(t){return this.bytes(Uint8Array.of(t&255))}u16(t){const n=new Uint8Array(2);return new DataView(n.buffer).setUint16(0,t,!0),this.bytes(n)}u32(t){const n=new Uint8Array(4);return new DataView(n.buffer).setUint32(0,t>>>0,!0),this.bytes(n)}zeros(t){return this.bytes(new Uint8Array(t))}done(){return O(this.chunks)}}function v(e,t,n,r){return new R().u16(e).u16(t).u32(8+n.length+r.length).bytes(n).bytes(r).done()}function z(e){const t=new R,n=[];for(const o of e){n.push(t.size);const i=o.length;i>32767?t.u16(32768|i>>>16).u16(i&65535):t.u16(i);for(let s=0;s<i;s+=1)t.u16(o.charCodeAt(s));t.u16(0)}t.size%4&&t.zeros(4-t.size%4);const r=new R().u32(e.length).u32(0).u32(0).u32(28+e.length*4).u32(0).done(),a=new R;for(const o of n)a.u32(o);return a.bytes(t.done()),v(ze,28,r,a.done())}const D=e=>({type:"string",value:e}),M=e=>({type:"int",value:e}),st=e=>({type:"hex",value:e}),G=e=>({type:"bool",value:e}),V=e=>({type:"ref",value:e});function x(e){if(!e.android)return 0;const t=Ge[e.name];if(!t)throw new Error(`未知的 Android 屬性 ${e.name}`);return t}function pe(e){const t=[],n=[],r=[],a=new Map,o=p=>{for(const m of p.attributes){const A=x(m);A&&!n.includes(A)&&(n.push(A),t.push(m.name))}p.children?.forEach(o)};o(e);const i=n.map((p,m)=>[p,t[m]]).sort((p,m)=>p[0]-m[0]);n.splice(0,n.length,...i.map(([p])=>p)),t.splice(0,t.length,...i.map(([,p])=>p));const s=p=>{let m=a.get(p);return m===void 0&&(m=t.length+r.length,r.push(p),a.set(p,m)),m},c=p=>p.android?n.indexOf(x(p)):s(p.name),d=s("android"),u=s(K);let E=1;const I=[],k=(p,m)=>{const A=new R().u32(E).u32(4294967295).done();I.push(v(p,16,A,m))},L=p=>{const m=[...p.attributes].sort((y,w)=>{const b=x(y),g=x(w);return b&&g?b-g:b||g?b?-1:1:y.name<w.name?-1:y.name>w.name?1:0}),A=new R().u32(4294967295).u32(s(p.name)).u16(20).u16(20).u16(m.length).u16(0).u16(0).u16(0);for(const y of m){const w=y.value,b=w.type==="string"?s(w.value):4294967295,[g,$]=w.type==="string"?[de,b]:w.type==="int"?[it,w.value]:w.type==="hex"?[rt,w.value]:w.type==="bool"?[ot,w.value?4294967295:0]:[at,w.value];A.u32(y.android?u:4294967295).u32(c(y)).u32(b).u16(8).u8(0).u8(g).u32($)}k(Je,A.done()),E+=1,p.children?.forEach(L),k(Ze,new R().u32(4294967295).u32(s(p.name)).done())};k(Ke,new R().u32(d).u32(u).done()),L(e),k(qe,new R().u32(d).u32(u).done());const h=z([...t,...r]),N=new R;for(const p of n)N.u32(p);const C=v(Qe,8,new Uint8Array(0),N.done());return v(He,8,new Uint8Array(0),O([h,C,...I]))}const ee=2130771968,ct=2130771969,lt=2130771970;function me(e){const t=e.targetSdk??Ue,n=Fe[t];if(!n)throw new Error(`沒有 Android API ${t} 的版本對照`);return{name:"manifest",attributes:[{name:"versionCode",android:!0,value:M(e.versionCode)},{name:"versionName",android:!0,value:D(e.versionName)},{name:"compileSdkVersion",android:!0,value:M(t)},{name:"compileSdkVersionCodename",android:!0,value:D(n)},{name:"package",value:D(e.packageName)}],children:[{name:"uses-sdk",attributes:[{name:"minSdkVersion",android:!0,value:M(xe)},{name:"targetSdkVersion",android:!0,value:M(t)}]},{name:"uses-permission",attributes:[{name:"name",android:!0,value:D("android.permission.INTERNET")}]},{name:"application",attributes:[{name:"theme",android:!0,value:V(Ve)},{name:"label",android:!0,value:D(e.label)},{name:"icon",android:!0,value:V(ee)},{name:"allowBackup",android:!0,value:G(!0)},{name:"hardwareAccelerated",android:!0,value:G(!0)},{name:"isGame",android:!0,value:G(!0)},{name:"roundIcon",android:!0,value:V(ee)},{name:"appCategory",android:!0,value:M(0)},...t>=36?[{name:"enableOnBackInvokedCallback",android:!0,value:G(!1)}]:[]],children:[{name:"activity",attributes:[{name:"name",android:!0,value:D("ink.larch.player.MainActivity")},{name:"exported",android:!0,value:G(!0)},{name:"screenOrientation",android:!0,value:M(e.portrait?Ye:Xe)},{name:"configChanges",android:!0,value:st(We)}],children:[{name:"intent-filter",attributes:[],children:[{name:"action",attributes:[{name:"name",android:!0,value:D("android.intent.action.MAIN")}]},{name:"category",attributes:[{name:"name",android:!0,value:D("android.intent.category.LAUNCHER")}]}]}]}]}]}}function ut(e){return pe(me(e))}const he={name:"adaptive-icon",attributes:[],children:[{name:"background",attributes:[{name:"drawable",android:!0,value:V(ct)}]},{name:"foreground",attributes:[{name:"drawable",android:!0,value:V(lt)}]}]};function dt(){return pe(he)}const X=[{qualifier:"mdpi",density:160,size:48},{qualifier:"hdpi",density:240,size:72},{qualifier:"xhdpi",density:320,size:96},{qualifier:"xxhdpi",density:480,size:144},{qualifier:"xxxhdpi",density:640,size:192}],te=432,ge=65534;function pt(e,t){const n=new Uint8Array(64),r=new DataView(n.buffer);return r.setUint32(0,64,!0),r.setUint16(14,e,!0),r.setUint16(24,t,!0),n}function mt(e){const t=["ic_launcher","ic_launcher_background","ic_launcher_foreground"],n=X.map(({qualifier:h,density:N})=>({density:N,sdk:4,entries:[{key:0,path:`res/mipmap-${h}-v4/ic_launcher.png`},h==="xxxhdpi"?{key:1,path:"res/mipmap-xxxhdpi-v4/ic_launcher_background.png"}:null,h==="xxxhdpi"?{key:2,path:"res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png"}:null]}));n.push({density:ge,sdk:26,entries:[{key:0,path:"res/mipmap-anydpi-v26/ic_launcher.xml"},null,null]});const r=n.flatMap(h=>h.entries.flatMap(N=>N?[N.path]:[])),a=z(r),o=z(["mipmap"]),i=z(t),s=new R().u8(1).u8(0).u16(0).u32(t.length).done(),c=new R;for(let h=0;h<t.length;h+=1)c.u32(1280);const d=v(nt,16,s,c.done()),u=n.map(h=>{const N=new R,C=new R;for(const A of h.entries){if(!A){N.u32(4294967295);continue}N.u32(C.size),C.u16(8).u16(0).u32(A.key).u16(8).u8(0).u8(de).u32(r.indexOf(A.path))}const p=84,m=new R().u8(1).u8(0).u16(0).u32(t.length).u32(p+t.length*4).bytes(pt(h.density,h.sdk)).done();return v(tt,p,m,O([N.done(),C.done()]))}),E=new Uint8Array(256);for(let h=0;h<Math.min(127,e.length);h+=1)new DataView(E.buffer).setUint16(h*2,e.charCodeAt(h),!0);const I=288,k=new R().u32(127).bytes(E).u32(I).u32(1).u32(I+o.length).u32(t.length).u32(0).done(),L=v(et,I,k,O([o,i,d,...u]));return v(je,12,new R().u32(1).done(),O([a,L]))}const ne=1024*1024;async function ae(e){return new Uint8Array(await crypto.subtle.digest("SHA-256",e))}async function ht(e,t){const n=e.reduce((o,i)=>o+Math.ceil((i instanceof Blob?i.size:i.length)/ne),0),r=[];for(const o of e)for await(const i of _e(o,ne)){const s=new Uint8Array(5+i.length);s[0]=165,new DataView(s.buffer).setUint32(1,i.length,!0),s.set(i,5),r.push(await ae(s)),t?.(r.length,n)}const a=new Uint8Array(5+r.length*32);return a[0]=90,new DataView(a.buffer).setUint32(1,r.length,!0),r.forEach((o,i)=>a.set(o,5+i*32)),ae(a)}async function gt(e){const n=[{path:"AndroidManifest.xml",data:ut(e),compress:!0},{path:"classes.dex",data:e.dex,compress:!0},{path:"resources.arsc",data:mt(e.packageName),align:4},{path:"res/mipmap-anydpi-v26/ic_launcher.xml",data:dt(),compress:!0},...X.map(({qualifier:c,size:d})=>{const u=e.icons.legacy.get(d);if(!u)throw new Error(`缺少 ${d}px 的 Android 圖示`);return{path:`res/mipmap-${c}-v4/ic_launcher.png`,data:u,align:4}}),{path:"res/mipmap-xxxhdpi-v4/ic_launcher_background.png",data:e.icons.background,align:4},{path:"res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png",data:e.icons.foreground,align:4},...e.assets.map(c=>({path:`assets/game/${c.path}`,data:c.data,compress:/\.(html?|js|css|json|txt|svg)$/i.test(c.path),align:4}))],r=await Se(n,(c,d)=>e.onProgress?.("zip",c,d)),a=new Blob(r.body),o=await ht([a,r.centralDirectory,r.end],(c,d)=>e.onProgress?.("digest",c,d)),i=await e.sign(o);if(i.length<32||new TextDecoder().decode(i.subarray(i.length-16))!=="APK Sig Block 42")throw new Error("APK 簽章回傳的格式不對");const s=r.end.slice();return new DataView(s.buffer).setUint32(16,r.bodySize+i.length,!0),[a,i,r.centralDirectory,s]}class _{parts=[];varint(t){if(!Number.isSafeInteger(t)||t<0)throw new Error(`protobuf 數值超出範圍：${t}`);const n=[];let r=t;for(;r>=128;)n.push(r%128|128),r=Math.floor(r/128);n.push(r),this.parts.push(Uint8Array.from(n))}key(t,n){this.varint(t*8+n)}uint(t,n){return this.key(t,0),this.varint(n),this}bool(t,n){return this.uint(t,n?1:0)}bytes(t,n){return this.key(t,2),this.varint(n.length),this.parts.push(n),this}string(t,n){return this.bytes(t,S(n))}message(t,n){return this.bytes(t,n.done())}done(){return O(this.parts)}}function ft(e){if(e.type==="ref")return new _().message(1,new _().uint(2,e.value));const t=e.type==="bool"?new _().bool(8,e.value):e.type==="int"?new _().uint(6,e.value):new _().uint(7,e.value);return new _().message(7,t)}function fe(e,t){const n=new _;t&&n.message(1,new _().string(1,"android").string(2,K)),n.string(3,e.name);const r=[...e.attributes].sort((a,o)=>{const i=x(a),s=x(o);return i&&s?i-s:i||s?i?-1:1:a.name<o.name?-1:a.name>o.name?1:0});for(const a of r){const o=new _;if(a.android&&o.string(1,K),o.string(2,a.name),a.value.type==="string"&&o.string(3,a.value.value),a.android&&o.uint(5,x(a)),a.value.type!=="string"){if(a.value.type==="int"&&a.value.value>2147483647)throw new Error(`${a.name} 超出 int32`);o.message(6,ft(a.value))}n.message(4,o)}for(const a of e.children||[])n.message(5,new _().message(1,fe(a,!1)));return n}function ye(e){return new _().message(1,fe(e,!0)).done()}function yt(e){return ye(me(e))}function wt(){return ye(he)}const j=1,At=3;function Et(e){const t=new Map([["ic_launcher",[...X.map(({qualifier:a,density:o})=>({density:o,sdk:4,path:`res/mipmap-${a}-v4/ic_launcher.png`,type:j})),{density:ge,sdk:26,path:"res/mipmap-anydpi-v26/ic_launcher.xml",type:At}]],["ic_launcher_background",[{density:640,sdk:4,path:"res/mipmap-xxxhdpi-v4/ic_launcher_background.png",type:j}]],["ic_launcher_foreground",[{density:640,sdk:4,path:"res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png",type:j}]]]),n=new _().message(1,new _().uint(1,1)).string(2,"mipmap");[...t].forEach(([a,o],i)=>{const s=new _().message(1,new _().uint(1,i)).string(2,a);for(const c of o){const d=new _().uint(18,c.density).uint(24,c.sdk),u=new _().string(1,c.path).uint(2,c.type);s.message(6,new _().message(1,d).message(2,new _().message(4,new _().message(5,u))))}n.message(3,s)});const r=new _().message(1,new _().uint(1,127)).string(2,e).message(3,n);return new _().message(2,r).done()}const St="1.15.6";function _t(){return new _().message(1,new _().string(2,St)).done()}function Ct(e,t){const n=S(`${e}: ${t}`),r=[];let a=0,o=72;for(;a<n.length;){let i=Math.min(n.length,a+o);for(;i<n.length&&i>a+1&&(n[i]&192)===128;)i-=1;r.push(r.length?O([S(" "),n.subarray(a,i),S(`\r
`)]):O([n.subarray(a,i),S(`\r
`)])),a=i,o=71}return O(r)}function Y(e){return O([...e.map(([t,n])=>Ct(t,n)),S(`\r
`)])}const ie="LARCH";async function kt(e){const t=async i=>W(new Uint8Array(await crypto.subtle.digest("SHA-256",i))),n=Y([["Manifest-Version","1.0"],["Created-By","Larch"]]),r=e.map(i=>({path:i.path,bytes:Y([["Name",i.path],["SHA-256-Digest",W(i.sha256)]])})),a=O([n,...r.map(i=>i.bytes)]),o=O([Y([["Signature-Version","1.0"],["SHA-256-Digest-Manifest",await t(a)],["Created-By","Larch"]]),...await Promise.all(r.map(async i=>Y([["Name",i.path],["SHA-256-Digest",await t(i.bytes)]])))]);return{manifest:a,signatureFile:o}}const bt=200*1024*1024;async function It(e){const t=/\.(html?|js|css|json|txt|svg|xml|pb|dex)$/i,n=[{path:"BundleConfig.pb",data:_t()},{path:"base/manifest/AndroidManifest.xml",data:yt({...e,targetSdk:e.targetSdk??Me})},{path:"base/dex/classes.dex",data:e.dex},{path:"base/resources.pb",data:Et(e.packageName)},{path:"base/res/mipmap-anydpi-v26/ic_launcher.xml",data:wt()},...X.map(({qualifier:c,size:d})=>{const u=e.icons.legacy.get(d);if(!u)throw new Error(`缺少 ${d}px 的 Android 圖示`);return{path:`base/res/mipmap-${c}-v4/ic_launcher.png`,data:u}}),{path:"base/res/mipmap-xxxhdpi-v4/ic_launcher_background.png",data:e.icons.background},{path:"base/res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png",data:e.icons.foreground},...e.assets.map(c=>({path:`base/assets/game/${c.path}`,data:c.data}))],r=[];for(const[c,d]of n.entries()){const u=await ce(d.data,{crc:!0,sha256:!0});r.push({crc:u.crc,sha256:u.sha256}),e.onProgress?.("digest",c+1,n.length)}const{manifest:a,signatureFile:o}=await kt(n.map((c,d)=>({path:c.path,sha256:r[d].sha256}))),i=await e.sign(o);if(i.length<64||i[0]!==48)throw new Error("AAB 簽章回傳的格式不對");const s=[{path:"META-INF/MANIFEST.MF",data:a,compress:!0},{path:`META-INF/${ie}.SF`,data:o,compress:!0},{path:`META-INF/${ie}.RSA`,data:i,compress:!0},...n.map((c,d)=>({path:c.path,data:c.data,crc:r[d].crc,compress:t.test(c.path)}))];return H(s,(c,d)=>e.onProgress?.("zip",c,d))}const f="LarchGame",re=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),l={project:"4C4152434800000000000001",projectConfigs:"4C4152434800000000000002",projectDebug:"4C4152434800000000000003",projectRelease:"4C4152434800000000000004",target:"4C4152434800000000000005",targetConfigs:"4C4152434800000000000006",targetDebug:"4C4152434800000000000007",targetRelease:"4C4152434800000000000008",sources:"4C4152434800000000000009",frameworks:"4C415243480000000000000A",resources:"4C415243480000000000000B",mainGroup:"4C415243480000000000000C",gameGroup:"4C415243480000000000000D",productsGroup:"4C415243480000000000000E",product:"4C415243480000000000000F",swiftRef:"4C4152434800000000000010",plistRef:"4C4152434800000000000011",htmlRef:"4C4152434800000000000012",assetsRef:"4C4152434800000000000013",swiftBuild:"4C4152434800000000000014",htmlBuild:"4C4152434800000000000015",assetsBuild:"4C4152434800000000000016"};function Nt(e){const t=r=>{const a={ALWAYS_SEARCH_USER_PATHS:"NO",CLANG_ANALYZER_NONNULL:"YES",CLANG_CXX_LANGUAGE_STANDARD:'"gnu++20"',CLANG_ENABLE_MODULES:"YES",CLANG_ENABLE_OBJC_ARC:"YES",CLANG_WARN_BLOCK_CAPTURE_AUTORELEASING:"YES",CLANG_WARN_BOOL_CONVERSION:"YES",CLANG_WARN_COMMA:"YES",CLANG_WARN_CONSTANT_CONVERSION:"YES",CLANG_WARN_DIRECT_OBJC_ISA_USAGE:"YES_ERROR",CLANG_WARN_DOCUMENTATION_COMMENTS:"YES",CLANG_WARN_EMPTY_BODY:"YES",CLANG_WARN_ENUM_CONVERSION:"YES",CLANG_WARN_INFINITE_RECURSION:"YES",CLANG_WARN_INT_CONVERSION:"YES",CLANG_WARN_NON_LITERAL_NULL_CONVERSION:"YES",CLANG_WARN_OBJC_LITERAL_CONVERSION:"YES",CLANG_WARN_OBJC_ROOT_CLASS:"YES_ERROR",CLANG_WARN_RANGE_LOOP_ANALYSIS:"YES",CLANG_WARN_STRICT_PROTOTYPES:"YES",CLANG_WARN_SUSPICIOUS_MOVE:"YES",CLANG_WARN_UNREACHABLE_CODE:"YES",CLANG_WARN__DUPLICATE_METHOD_MATCH:"YES",COPY_PHASE_STRIP:"NO",DEBUG_INFORMATION_FORMAT:r?"dwarf":'"dwarf-with-dsym"',ENABLE_NS_ASSERTIONS:r?"YES":"NO",ENABLE_STRICT_OBJC_MSGSEND:"YES",ENABLE_USER_SCRIPT_SANDBOXING:"YES",GCC_C_LANGUAGE_STANDARD:"gnu17",GCC_NO_COMMON_BLOCKS:"YES",GCC_WARN_64_TO_32_BIT_CONVERSION:"YES",GCC_WARN_ABOUT_RETURN_TYPE:"YES_ERROR",GCC_WARN_UNDECLARED_SELECTOR:"YES",GCC_WARN_UNINITIALIZED_AUTOS:"YES_AGGRESSIVE",GCC_WARN_UNUSED_FUNCTION:"YES",GCC_WARN_UNUSED_VARIABLE:"YES",IPHONEOS_DEPLOYMENT_TARGET:"15.0",MTL_ENABLE_DEBUG_INFO:r?"INCLUDE_SOURCE":"NO",SDKROOT:"iphoneos",...r?{ENABLE_TESTABILITY:"YES",GCC_DYNAMIC_NO_PIC:"NO",GCC_OPTIMIZATION_LEVEL:"0",GCC_PREPROCESSOR_DEFINITIONS:`(
					"DEBUG=1",
					"$(inherited)",
				)`,ONLY_ACTIVE_ARCH:"YES",SWIFT_ACTIVE_COMPILATION_CONDITIONS:'"DEBUG $(inherited)"',SWIFT_OPTIMIZATION_LEVEL:'"-Onone"'}:{SWIFT_COMPILATION_MODE:"wholemodule",VALIDATE_PRODUCT:"YES"}};return Object.keys(a).sort().map(o=>`				${o} = ${a[o]};
`).join("")},n=`				ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon;
				CODE_SIGN_STYLE = Automatic;
				CURRENT_PROJECT_VERSION = ${e.build};
				DEVELOPMENT_TEAM = "";
				GENERATE_INFOPLIST_FILE = NO;
				INFOPLIST_FILE = ${f}/Info.plist;
				LD_RUNPATH_SEARCH_PATHS = (
					"$(inherited)",
					"@executable_path/Frameworks",
				);
				MARKETING_VERSION = ${e.version};
				PRODUCT_BUNDLE_IDENTIFIER = ${e.bundleId};
				PRODUCT_NAME = "$(TARGET_NAME)";
				SUPPORTS_MACCATALYST = NO;
				SUPPORTS_XR_DESIGNED_FOR_IPHONE_IPAD = NO;
				SWIFT_VERSION = 5.0;
				TARGETED_DEVICE_FAMILY = "1,2";
`;return`// !$*UTF8*$!
{
	archiveVersion = 1;
	classes = {
	};
	objectVersion = 56;
	objects = {

/* Begin PBXBuildFile section */
		${l.swiftBuild} /* ${f}.swift in Sources */ = {isa = PBXBuildFile; fileRef = ${l.swiftRef} /* ${f}.swift */; };
		${l.htmlBuild} /* game.html in Resources */ = {isa = PBXBuildFile; fileRef = ${l.htmlRef} /* game.html */; };
		${l.assetsBuild} /* Assets.xcassets in Resources */ = {isa = PBXBuildFile; fileRef = ${l.assetsRef} /* Assets.xcassets */; };
/* End PBXBuildFile section */

/* Begin PBXFileReference section */
		${l.product} /* ${f}.app */ = {isa = PBXFileReference; explicitFileType = wrapper.application; includeInIndex = 0; path = ${f}.app; sourceTree = BUILT_PRODUCTS_DIR; };
		${l.swiftRef} /* ${f}.swift */ = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = ${f}.swift; sourceTree = "<group>"; };
		${l.plistRef} /* Info.plist */ = {isa = PBXFileReference; lastKnownFileType = text.plist.xml; path = Info.plist; sourceTree = "<group>"; };
		${l.htmlRef} /* game.html */ = {isa = PBXFileReference; lastKnownFileType = text.html; path = game.html; sourceTree = "<group>"; };
		${l.assetsRef} /* Assets.xcassets */ = {isa = PBXFileReference; lastKnownFileType = folder.assetcatalog; path = Assets.xcassets; sourceTree = "<group>"; };
/* End PBXFileReference section */

/* Begin PBXFrameworksBuildPhase section */
		${l.frameworks} /* Frameworks */ = {
			isa = PBXFrameworksBuildPhase;
			buildActionMask = 2147483647;
			files = (
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXFrameworksBuildPhase section */

/* Begin PBXGroup section */
		${l.mainGroup} = {
			isa = PBXGroup;
			children = (
				${l.gameGroup} /* ${f} */,
				${l.productsGroup} /* Products */,
			);
			sourceTree = "<group>";
		};
		${l.gameGroup} /* ${f} */ = {
			isa = PBXGroup;
			children = (
				${l.swiftRef} /* ${f}.swift */,
				${l.htmlRef} /* game.html */,
				${l.assetsRef} /* Assets.xcassets */,
				${l.plistRef} /* Info.plist */,
			);
			path = ${f};
			sourceTree = "<group>";
		};
		${l.productsGroup} /* Products */ = {
			isa = PBXGroup;
			children = (
				${l.product} /* ${f}.app */,
			);
			name = Products;
			sourceTree = "<group>";
		};
/* End PBXGroup section */

/* Begin PBXNativeTarget section */
		${l.target} /* ${f} */ = {
			isa = PBXNativeTarget;
			buildConfigurationList = ${l.targetConfigs} /* Build configuration list for PBXNativeTarget "${f}" */;
			buildPhases = (
				${l.sources} /* Sources */,
				${l.frameworks} /* Frameworks */,
				${l.resources} /* Resources */,
			);
			buildRules = (
			);
			dependencies = (
			);
			name = ${f};
			productName = ${f};
			productReference = ${l.product} /* ${f}.app */;
			productType = "com.apple.product-type.application";
		};
/* End PBXNativeTarget section */

/* Begin PBXProject section */
		${l.project} /* Project object */ = {
			isa = PBXProject;
			attributes = {
				BuildIndependentTargetsInParallel = 1;
				LastSwiftUpdateCheck = 1600;
				LastUpgradeCheck = 1600;
				TargetAttributes = {
					${l.target} = {
						CreatedOnToolsVersion = 16.0;
					};
				};
			};
			buildConfigurationList = ${l.projectConfigs} /* Build configuration list for PBXProject "${f}" */;
			compatibilityVersion = "Xcode 14.0";
			developmentRegion = en;
			hasScannedForEncodings = 0;
			knownRegions = (
				en,
				Base,
				"zh-Hant",
			);
			mainGroup = ${l.mainGroup};
			productRefGroup = ${l.productsGroup} /* Products */;
			projectDirPath = "";
			projectRoot = "";
			targets = (
				${l.target} /* ${f} */,
			);
		};
/* End PBXProject section */

/* Begin PBXResourcesBuildPhase section */
		${l.resources} /* Resources */ = {
			isa = PBXResourcesBuildPhase;
			buildActionMask = 2147483647;
			files = (
				${l.htmlBuild} /* game.html in Resources */,
				${l.assetsBuild} /* Assets.xcassets in Resources */,
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXResourcesBuildPhase section */

/* Begin PBXSourcesBuildPhase section */
		${l.sources} /* Sources */ = {
			isa = PBXSourcesBuildPhase;
			buildActionMask = 2147483647;
			files = (
				${l.swiftBuild} /* ${f}.swift in Sources */,
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXSourcesBuildPhase section */

/* Begin XCBuildConfiguration section */
		${l.projectDebug} /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${t(!0)}			};
			name = Debug;
		};
		${l.projectRelease} /* Release */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${t(!1)}			};
			name = Release;
		};
		${l.targetDebug} /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${n}			};
			name = Debug;
		};
		${l.targetRelease} /* Release */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${n}			};
			name = Release;
		};
/* End XCBuildConfiguration section */

/* Begin XCConfigurationList section */
		${l.projectConfigs} /* Build configuration list for PBXProject "${f}" */ = {
			isa = XCConfigurationList;
			buildConfigurations = (
				${l.projectDebug} /* Debug */,
				${l.projectRelease} /* Release */,
			);
			defaultConfigurationIsVisible = 0;
			defaultConfigurationName = Release;
		};
		${l.targetConfigs} /* Build configuration list for PBXNativeTarget "${f}" */ = {
			isa = XCConfigurationList;
			buildConfigurations = (
				${l.targetDebug} /* Debug */,
				${l.targetRelease} /* Release */,
			);
			defaultConfigurationIsVisible = 0;
			defaultConfigurationName = Release;
		};
/* End XCConfigurationList section */
	};
	rootObject = ${l.project} /* Project object */;
}
`}function $t(){const e=`<BuildableReference
               BuildableIdentifier = "primary"
               BlueprintIdentifier = "${l.target}"
               BuildableName = "${f}.app"
               BlueprintName = "${f}"
               ReferencedContainer = "container:${f}.xcodeproj">
            </BuildableReference>`;return`<?xml version="1.0" encoding="UTF-8"?>
<Scheme
   LastUpgradeVersion = "1600"
   version = "1.7">
   <BuildAction
      parallelizeBuildables = "YES"
      buildImplicitDependencies = "YES">
      <BuildActionEntries>
         <BuildActionEntry
            buildForTesting = "YES"
            buildForRunning = "YES"
            buildForProfiling = "YES"
            buildForArchiving = "YES"
            buildForAnalyzing = "YES">
            ${e}
         </BuildActionEntry>
      </BuildActionEntries>
   </BuildAction>
   <TestAction
      buildConfiguration = "Debug"
      selectedDebuggerIdentifier = "Xcode.DebuggerFoundation.Debugger.LLDB"
      selectedLauncherIdentifier = "Xcode.DebuggerFoundation.Launcher.LLDB"
      shouldUseLaunchSchemeArgsEnv = "YES">
   </TestAction>
   <LaunchAction
      buildConfiguration = "Debug"
      selectedDebuggerIdentifier = "Xcode.DebuggerFoundation.Debugger.LLDB"
      selectedLauncherIdentifier = "Xcode.DebuggerFoundation.Launcher.LLDB"
      launchStyle = "0"
      useCustomWorkingDirectory = "NO"
      ignoresPersistentStateOnLaunch = "NO"
      debugDocumentVersioning = "YES"
      debugServiceExtension = "internal"
      allowLocationSimulation = "YES">
      <BuildableProductRunnable
         runnableDebuggingMode = "0">
         ${e}
      </BuildableProductRunnable>
   </LaunchAction>
   <ProfileAction
      buildConfiguration = "Release"
      shouldUseLaunchSchemeArgsEnv = "YES"
      savedToolIdentifier = ""
      useCustomWorkingDirectory = "NO"
      debugDocumentVersioning = "YES">
      <BuildableProductRunnable
         runnableDebuggingMode = "0">
         ${e}
      </BuildableProductRunnable>
   </ProfileAction>
   <AnalyzeAction
      buildConfiguration = "Debug">
   </AnalyzeAction>
   <ArchiveAction
      buildConfiguration = "Release"
      revealArchiveInOrganizer = "YES">
   </ArchiveAction>
</Scheme>
`}function Rt(e){const t=e.portrait?["UIInterfaceOrientationPortrait","UIInterfaceOrientationPortraitUpsideDown"]:["UIInterfaceOrientationLandscapeLeft","UIInterfaceOrientationLandscapeRight"],n=r=>`	<array>
${r.map(a=>`		<string>${a}</string>`).join(`
`)}
	</array>`;return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>$(DEVELOPMENT_LANGUAGE)</string>
	<key>CFBundleDisplayName</key>
	<string>${re(e.name)}</string>
	<key>CFBundleExecutable</key>
	<string>$(EXECUTABLE_NAME)</string>
	<key>CFBundleIdentifier</key>
	<string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>$(PRODUCT_NAME)</string>
	<key>CFBundlePackageType</key>
	<string>$(PRODUCT_BUNDLE_PACKAGE_TYPE)</string>
	<key>CFBundleShortVersionString</key>
	<string>$(MARKETING_VERSION)</string>
	<key>CFBundleVersion</key>
	<string>$(CURRENT_PROJECT_VERSION)</string>
	<key>ITSAppUsesNonExemptEncryption</key>
	<false/>
	<key>LSApplicationCategoryType</key>
	<string>public.app-category.games</string>
	<key>LSRequiresIPhoneOS</key>
	<true/>
	<key>LarchLocale</key>
	<string>${re(e.locale)}</string>
	<key>NSAppTransportSecurity</key>
	<dict>
		<key>NSAllowsArbitraryLoadsInWebContent</key>
		<true/>
	</dict>
	<key>UIApplicationSceneManifest</key>
	<dict>
		<key>UIApplicationSupportsMultipleScenes</key>
		<false/>
		<key>UISceneConfigurations</key>
		<dict>
			<key>UIWindowSceneSessionRoleApplication</key>
			<array>
				<dict>
					<key>UISceneConfigurationName</key>
					<string>Default Configuration</string>
					<key>UISceneDelegateClassName</key>
					<string>$(PRODUCT_MODULE_NAME).SceneDelegate</string>
				</dict>
			</array>
		</dict>
	</dict>
	<key>UIApplicationSupportsIndirectInputEvents</key>
	<true/>
	<key>UILaunchScreen</key>
	<dict>
		<key>UIColorName</key>
		<string>LaunchBackground</string>
	</dict>
	<key>UIRequiresFullScreen</key>
	<true/>
	<key>UIStatusBarHidden</key>
	<true/>
	<key>UISupportedInterfaceOrientations</key>
${n(t)}
	<key>UISupportedInterfaceOrientations~ipad</key>
${n(t)}
</dict>
</plist>
`}function Ot(e){return[`${e.name} · iOS／iPadOS（Xcode 專案）`,"","需要：一台 Mac、Xcode 16 以上、一個 Apple 帳號（免費的也可以先裝到自己的手機上玩）。","","1. 解壓縮，按兩下 LarchGame.xcodeproj，用 Xcode 打開。","2. 左邊點最上面的 LarchGame →「Signing & Capabilities」→ Team 選你自己的 Apple 帳號。","   如果 Xcode 說 Bundle Identifier 已被使用，把它改成你自己的，例如 com.你的名字.遊戲名。","3. 上方選你的 iPhone／iPad（用線接上，第一次要在手機的「設定 → 隱私權與安全性」開啟開發者模式），按 ▶︎。","   免費帳號裝的 App 七天後要重新按一次 ▶︎；付費的 Apple Developer Program 沒有這個限制。","4. 要上架 App Store 或 TestFlight：選單 Product → Archive，再依 Xcode 的指示上傳。","","圖示在 LarchGame/Assets.xcassets/AppIcon.appiconset，想換就直接換那張 1024×1024 的圖。","更新遊戲內容：回 Larch 重新匯出，用新的 LarchGame/game.html 蓋掉舊的再按一次 ▶︎ 即可；玩家的存檔會留著。","",`${e.name} · iOS / iPadOS (Xcode project)`,"","You need a Mac, Xcode 16 or later, and an Apple Account (a free one is enough to play on your own device).","1. Unzip and open LarchGame.xcodeproj in Xcode.","2. Select the LarchGame target → Signing & Capabilities → choose your Team. Change the Bundle Identifier if Xcode says it is taken.","3. Pick your iPhone or iPad as the run destination and press Run. (Enable Developer Mode on the device the first time.)","4. To ship on the App Store or TestFlight: Product → Archive, then follow the upload steps.","To update the game, export again from Larch and replace LarchGame/game.html. Player saves are kept."].join(`
`)}function Tt(e,t){const n=o=>S(`${JSON.stringify(o,null,2)}
`),r=`${e}/${f}`,a=`${r}/Assets.xcassets`;return[{path:`${e}/README.txt`,data:S(Ot(t))},{path:`${e}/${f}.xcodeproj/project.pbxproj`,data:S(Nt(t))},{path:`${e}/${f}.xcodeproj/xcshareddata/xcschemes/${f}.xcscheme`,data:S($t())},{path:`${r}/${f}.swift`,data:S(t.swiftSource)},{path:`${r}/Info.plist`,data:S(Rt(t))},{path:`${r}/game.html`,data:t.html},{path:`${a}/Contents.json`,data:n({info:{author:"xcode",version:1}})},{path:`${a}/AppIcon.appiconset/Contents.json`,data:n({images:[{filename:"AppIcon.png",idiom:"universal",platform:"ios",size:"1024x1024"}],info:{author:"xcode",version:1}})},{path:`${a}/AppIcon.appiconset/AppIcon.png`,data:t.iconPng},{path:`${a}/LaunchBackground.colorset/Contents.json`,data:n({colors:[{color:{"color-space":"srgb",components:{alpha:"1.000",blue:"0.000",green:"0.000",red:"0.000"}},idiom:"universal"}],info:{author:"xcode",version:1}})}]}const we=e=>e.replace(/[\u0000-\u001f\u007f]+/g," ").trim();function Ae(e){return we(e).replace(/[/\\]+/g,"-").replace(/^\.+/,"").slice(0,80).trim()||"Larch Game"}function Lt(e){return[`${e.name} · Linux`,"","怎麼開始玩：","- GNOME（Ubuntu、Fedora 預設）：在資料夾裡對 play.sh 按右鍵 →「以程式執行」（Run as a Program）。",`- KDE、XFCE、Cinnamon：直接按兩下「${Ae(e.name)}.desktop」，第一次會問要不要信任它。`,"- 終端機：cd 到這個資料夾，執行 ./play.sh","","遊戲會用電腦上的 Chrome、Chromium、Edge、Brave 或 Vivaldi 開成獨立視窗（沒有網址列）；都沒有的話用 Firefox。","想把遊戲放進應用程式選單：在終端機執行 ./play.sh --install（移除用 ./play.sh --uninstall）。","存檔跟著瀏覽器的資料放在 ~/.local/share/larch-games/ 底下；換一個瀏覽器開，存檔不會跟過去。","整個資料夾要放在一起，game.html 就是遊戲本體。","","How to play:","- GNOME (Ubuntu, Fedora): right-click play.sh in this folder → Run as a Program.","- KDE, XFCE, Cinnamon: double-click the .desktop file and trust it the first time.","- Terminal: ./play.sh","The game opens as its own window in Chrome, Chromium, Edge, Brave or Vivaldi, falling back to Firefox.","Add it to your applications menu with ./play.sh --install (remove with --uninstall).","Saves are kept with the browser data under ~/.local/share/larch-games/."].join(`
`)}function Dt(e,t){if(!/^[a-z0-9]+$/.test(t.gameId))throw new Error("遊戲識別碼格式不對");if(!t.launcher.includes("__LARCH_GAME_ID__"))throw new Error("Linux 啟動程式少了識別碼欄位");const n=we(t.name)||"Larch Game",r=["[Desktop Entry]","Type=Application","Version=1.0",`Name=${n}`,"Comment=Made with Larch",'Exec=sh -c "exec \\\\"\\\\$(dirname \\\\"\\\\$1\\\\")/play.sh\\\\"" sh %k',"Icon=applications-games","Terminal=false","Categories=Game;",`StartupWMClass=larch-${t.gameId}`,""].join(`
`);return[{path:e,directory:!0},{path:`${e}/play.sh`,data:S(t.launcher.split("__LARCH_GAME_ID__").join(t.gameId)),mode:493},{path:`${e}/${Ae(n)}.desktop`,data:S(r),mode:493},{path:`${e}/game.html`,data:t.html},{path:`${e}/icon.png`,data:t.iconPng},{path:`${e}/README.txt`,data:S(Lt(t))},{path:`${e}/AI-DISCLOSURE.txt`,data:S(t.disclosure)}]}const vt="ink.larch.game.g00000000000000000000000",Ee="LarchPlayer",P=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),oe=(e,t)=>`<data>
${t}${W(e)}
${t}</data>`;function Bt(e){const t=P(e.name);return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>${e.locale.toLowerCase().startsWith("zh")?"zh_TW":"en"}</string>
	<key>CFBundleDisplayName</key>
	<string>${t}</string>
	<key>CFBundleExecutable</key>
	<string>${Ee}</string>
	<key>CFBundleIconFile</key>
	<string>AppIcon</string>
	<key>CFBundleIdentifier</key>
	<string>${P(e.bundleId)}</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>${t}</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>${P(e.version)}</string>
	<key>CFBundleSupportedPlatforms</key>
	<array>
		<string>MacOSX</string>
	</array>
	<key>CFBundleVersion</key>
	<string>${P(e.build)}</string>
	<key>LSApplicationCategoryType</key>
	<string>public.app-category.games</string>
	<key>LSMinimumSystemVersion</key>
	<string>11.0</string>
	<key>LarchLocale</key>
	<string>${P(e.locale)}</string>
	<key>LarchStageHeight</key>
	<integer>${Math.max(1,Math.round(e.stage.height))}</integer>
	<key>LarchStageWidth</key>
	<integer>${Math.max(1,Math.round(e.stage.width))}</integer>
	<key>NSAppTransportSecurity</key>
	<dict>
		<key>NSAllowsArbitraryLoadsInWebContent</key>
		<true/>
	</dict>
	<key>NSHighResolutionCapable</key>
	<true/>
	<key>NSHumanReadableCopyright</key>
	<string>Made with Larch</string>
	<key>NSPrincipalClass</key>
	<string>NSApplication</string>
	<key>NSSupportsAutomaticGraphicsSwitching</key>
	<true/>
</dict>
</plist>
`}const Pt=`	<key>rules</key>
	<dict>
		<key>^Resources/</key>
		<true/>
		<key>^Resources/.*\\.lproj/</key>
		<dict>
			<key>optional</key>
			<true/>
			<key>weight</key>
			<real>1000</real>
		</dict>
		<key>^Resources/.*\\.lproj/locversion.plist$</key>
		<dict>
			<key>omit</key>
			<true/>
			<key>weight</key>
			<real>1100</real>
		</dict>
		<key>^Resources/Base\\.lproj/</key>
		<dict>
			<key>weight</key>
			<real>1010</real>
		</dict>
		<key>^version.plist$</key>
		<true/>
	</dict>
	<key>rules2</key>
	<dict>
		<key>.*\\.dSYM($|/)</key>
		<dict>
			<key>weight</key>
			<real>11</real>
		</dict>
		<key>^(.*/)?\\.DS_Store$</key>
		<dict>
			<key>omit</key>
			<true/>
			<key>weight</key>
			<real>2000</real>
		</dict>
		<key>^(Frameworks|SharedFrameworks|PlugIns|Plug-ins|XPCServices|Helpers|MacOS|Library/(Automator|Spotlight|LoginItems))/</key>
		<dict>
			<key>nested</key>
			<true/>
			<key>weight</key>
			<real>10</real>
		</dict>
		<key>^.*</key>
		<true/>
		<key>^Info\\.plist$</key>
		<dict>
			<key>omit</key>
			<true/>
			<key>weight</key>
			<real>20</real>
		</dict>
		<key>^PkgInfo$</key>
		<dict>
			<key>omit</key>
			<true/>
			<key>weight</key>
			<real>20</real>
		</dict>
		<key>^Resources/</key>
		<dict>
			<key>weight</key>
			<real>20</real>
		</dict>
		<key>^Resources/.*\\.lproj/</key>
		<dict>
			<key>optional</key>
			<true/>
			<key>weight</key>
			<real>1000</real>
		</dict>
		<key>^Resources/.*\\.lproj/locversion.plist$</key>
		<dict>
			<key>omit</key>
			<true/>
			<key>weight</key>
			<real>1100</real>
		</dict>
		<key>^Resources/Base\\.lproj/</key>
		<dict>
			<key>weight</key>
			<real>1010</real>
		</dict>
		<key>^[^/]+$</key>
		<dict>
			<key>nested</key>
			<true/>
			<key>weight</key>
			<real>10</real>
		</dict>
		<key>^embedded\\.provisionprofile$</key>
		<dict>
			<key>weight</key>
			<real>20</real>
		</dict>
		<key>^version\\.plist$</key>
		<dict>
			<key>weight</key>
			<real>20</real>
		</dict>
	</dict>
`,xt=(e,t)=>e<t?-1:e>t?1:0;function Ut(e){const t=[...e].sort((a,o)=>xt(a.path,o.path)),n=t.map(a=>`		<key>${P(a.path)}</key>
		${oe(a.sha1,"		")}`).join(`
`),r=t.map(a=>`		<key>${P(a.path)}</key>
		<dict>
			<key>hash2</key>
			${oe(a.sha256,"			")}
		</dict>`).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>files</key>
	<dict>
${n}
	</dict>
	<key>files2</key>
	<dict>
${r}
	</dict>
${Pt}</dict>
</plist>
`}const Mt=4208856256,Ft=4208856066,Gt=29;function Vt(e,t,n,r){const a=S(t),o=S(vt);if(a.length!==o.length)throw new Error("macOS 識別碼長度不符");const i=e.slice(),s=new DataView(i.buffer,i.byteOffset,i.byteLength),c=[];if(s.getUint32(0)===3405691582){const u=s.getUint32(4);for(let E=0;E<u;E+=1)c.push(s.getUint32(8+E*20+8))}else if(s.getUint32(0,!0)===4277009103)c.push(0);else throw new Error("macOS 播放器外殼格式不對");let d=0;for(const u of c){if(s.getUint32(u,!0)!==4277009103)throw new Error("macOS 播放器外殼格式不對");const E=s.getUint32(u+16,!0);let I=u+32,k=-1;for(let h=0;h<E;h+=1)s.getUint32(I,!0)===Gt&&(k=u+s.getUint32(I+8,!0)),I+=s.getUint32(I+4,!0);if(k<0||s.getUint32(k)!==Mt)throw new Error("macOS 播放器外殼沒有簽章");const L=s.getUint32(k+8);for(let h=0;h<L;h+=1){const N=s.getUint32(k+12+h*8),C=k+s.getUint32(k+16+h*8);if(!(N===0||N>=4096&&N<4101)||s.getUint32(C)!==Ft)continue;const p=s.getUint32(C+16),m=s.getUint32(C+20),A=s.getUint32(C+24),y=i[C+36],w=i[C+37],b=i.subarray(C+m,C+m+o.length+1);if(b[o.length]!==0||!o.every(($,B)=>b[B]===$))throw new Error("macOS 播放器外殼的識別碼對不上");if(A<3)throw new Error("macOS 播放器外殼沒有資源封條");const g=$=>{if(w===1)return Ce($);if(w===2||w===3)return le($);throw new Error(`macOS 播放器外殼用了不支援的雜湊（${w}）`)};i.set(a,C+m),i.set(g(n).subarray(0,y),C+p-1*y),i.set(g(r).subarray(0,y),C+p-3*y),d+=1}}if(!d)throw new Error("macOS 播放器外殼沒有 CodeDirectory");return i}async function Wt(e,t){const n=S(Bt(t)),r=t.resources.reduce((u,E)=>u+(E.data instanceof Blob?E.data.size:E.data.length),0);let a=0;const o=[];for(const u of t.resources){const E=await ce(u.data,{crc:!0,sha1:!0,sha256:!0},I=>t.onHashed?.(a+I,r));a+=E.size,o.push({path:u.path,data:u.data,sha1:E.sha1,sha256:E.sha256,crc:E.crc})}const i=S(Ut(o.map(u=>({path:`Resources/${u.path}`,sha1:u.sha1,sha256:u.sha256})))),s=Vt(t.shell,t.bundleId,n,i),c=`${e}/Contents`,d=new Set([e,c,`${c}/MacOS`,`${c}/Resources`,`${c}/_CodeSignature`]);for(const u of o){const E=u.path.split("/").slice(0,-1);for(let I=1;I<=E.length;I+=1)d.add(`${c}/Resources/${E.slice(0,I).join("/")}`)}return[...[...d].map(u=>({path:u,directory:!0})),{path:`${c}/Info.plist`,data:n,compress:!0},{path:`${c}/PkgInfo`,data:S("APPL????")},{path:`${c}/MacOS/${Ee}`,data:s,mode:493,compress:!0},...o.map(u=>({path:`${c}/Resources/${u.path}`,data:u.data,crc:u.crc})),{path:`${c}/_CodeSignature/CodeResources`,data:i,compress:!0}]}function Xt(e){const n=[["icp4",16],["icp5",32],["icp6",64],["ic07",128],["ic08",256],["ic09",512],["ic10",1024],["ic11",32],["ic12",64],["ic13",256],["ic14",512]].filter(([,i])=>e.has(i)).map(([i,s])=>{const c=e.get(s),d=new Uint8Array(8+c.length);return d.set(S(i),0),new DataView(d.buffer).setUint32(4,d.length),d.set(c,8),d}),r=8+n.reduce((i,s)=>i+s.length,0),a=new Uint8Array(r);a.set(S("icns"),0),new DataView(a.buffer).setUint32(4,r);let o=8;for(const i of n)a.set(i,o),o+=i.length;return a}const T=60;function Yt(e){return`g${Oe(le(S(e))).slice(0,23)}`}function zt(e){return e.name.replace(/[\u0000-\u001f\u007f]+/g," ").trim().slice(0,60)||"Larch Game"}function q(e){return e.replace(/[/:\\]+/g,"-").replace(/^\.+/,"").trim().slice(0,60)||"Larch Game"}function jt(e=new Date){const t=n=>String(n).padStart(2,"0");return{version:`${e.getFullYear()}.${e.getMonth()+1}.${e.getDate()}`,build:`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}${t(e.getHours())}${t(e.getMinutes())}`,versionCode:Math.max(1,Math.floor((e.getTime()-Date.UTC(2024,0,1))/6e4))}}async function J(e,t){const n=await e.json().catch(()=>({}));return new Error(n.error||t)}async function se(e){const t=e==="macos"?"macOS":"Android",n=await fetch(`/api/export/native/${e}/shell`);if(!n.ok)throw await J(n,`無法取得 ${t} 播放器，請稍後再試一次。`);return new Uint8Array(await n.arrayBuffer())}async function Ht(e,t){const n=await fetch("/api/export/native/android/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({projectId:e,digest:W(t)})});if(!n.ok)throw await J(n,"無法替 APK 簽章，請稍後再試一次。");const r=await n.json();if(!r.block)throw new Error("無法替 APK 簽章，請稍後再試一次。");return ue(r.block)}async function Kt(e,t){const n=await fetch("/api/export/native/android/sign-bundle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({projectId:e,signatureFile:W(t)})});if(!n.ok)throw await J(n,"無法替 AAB 簽章，請稍後再試一次。");const r=await n.json();if(!r.block)throw new Error("無法替 AAB 簽章，請稍後再試一次。");return ue(r.block)}const qt=e=>Te([e.settings.faviconUrl,De(e)],Le);function Jt(e){return[`${e} · macOS`,"",`1. 解壓縮，把「${q(e)}.app」拖進「應用程式」資料夾（放在其他地方也可以）。`,"2. 第一次打開：按兩下後如果出現「Apple 無法驗證⋯⋯是否包含惡意軟體」，先按「完成」，","   再打開「系統設定 → 隱私權與安全性」，捲到最下面，在這個 App 旁邊按「強制打開」並輸入密碼。","   （macOS 12 以前是「系統偏好設定 → 安全性與隱私權 → 一般 → 強制打開」。）之後就能直接按兩下。","   會這樣是因為 App 沒有經過 Apple 公證；公證需要作者自己的 Apple Developer 帳號。","3. Apple 晶片與 Intel 的 Mac 都能玩，需要 macOS 11 以上。","","存檔留在這台 Mac 上。下載新版、把舊的 App 換掉，存檔不會不見。","",`${e} · macOS`,"",`1. Unzip and drag “${q(e)}.app” into Applications (anywhere else works too).`,"2. First launch: if macOS says it cannot verify the app, click Done, then open System Settings →","   Privacy & Security, scroll down and click “Open Anyway” next to this app. After that it opens normally.","   This happens because the app is not notarized by Apple, which needs the author’s own Apple Developer account.","3. Runs on Apple silicon and Intel Macs with macOS 11 or later. Saves stay on this Mac when you replace the app with a newer version."].join(`
`)}async function Ua(e,t,n,r={}){const a=zt(e),o=Yt(e.id),i=`ink.larch.game.${o}`,s=e.locale||"zh-Hant",c=ve(e.settings.resolution),d=c.height>c.width,{version:u,build:E,versionCode:I}=jt(),k=ke(e.name),L=S(Q(e));n?.(0,null,"shell");const h=t==="mac"?await se("macos"):t==="android"?await se("android"):null;n?.(0,null,"media");const N=await be(e,{maxMediaBytes:Ie.nativeApp,camera:t==="linux",onMedia:(A,y)=>n?.(y?Math.round(A/y*T):T,y?{done:A,total:y}:null,"media")}),C=new Blob(N.parts,{type:"text/html"}),p=[...N.warnings,...Ne(N.missing)];n?.(T,null,"icon");const m=await qt(e);try{if(t==="mac"){const A=new Map;for(const g of[16,32,64,128,256,512,1024])A.set(g,await U(m,g,"mac"));n?.(T+5,null,"sign");const y=`${q(a)}.app`,w=await Wt(y,{shell:h,name:a,bundleId:i,version:u,build:E,locale:s,stage:c,resources:[{path:"game.html",data:C},{path:"AppIcon.icns",data:Xt(A)}],onHashed:(g,$)=>n?.(T+5+Math.round(g/Math.max(1,$)*20),null,"sign")});n?.(88,null,"assemble");const b=await H([...w.map(g=>g.path.endsWith("/game.html")?{...g,compress:!0}:g),{path:"README.txt",data:S(Jt(a)),compress:!0},{path:"AI-DISCLOSURE.txt",data:L,compress:!0}]);n?.(100,null,"assemble"),F(b,`${k}-mac.zip`,"application/zip")}else if(t==="android"){const A=new Map;for(const{size:b}of X)A.set(b,await U(m,b,"rounded"));const y={legacy:A,background:await U(m,te,"adaptive-background"),foreground:await U(m,te,"adaptive-foreground")};n?.(T+5,null,"assemble");const w=[{path:"index.html",data:C},{path:"AI-DISCLOSURE.txt",data:L}];if(r.androidFormat==="aab"){const b=await It({packageName:i,label:a,versionCode:I,versionName:u,portrait:d,dex:h,icons:y,assets:w,sign:$=>(n?.(80,null,"sign"),Kt(e.id,$)),onProgress:($,B,Z)=>n?.($==="digest"?T+5+Math.round(B/Math.max(1,Z)*15):82+Math.round(B/Math.max(1,Z)*17),null,"assemble")}),g=new Blob(b);g.size>bt&&p.push(`這份 AAB 有 ${Math.ceil(g.size/1024/1024)} MB：Google Play 的基本模組上限是 200 MB，傳上去會被拒收。先移除沒用到的素材、或把大的影片音樂換小一點再匯出。`),n?.(100,null,"sign"),F([g],`${k}.aab`,"application/octet-stream")}else{const b=await gt({packageName:i,label:a,versionCode:I,versionName:u,portrait:d,dex:h,icons:y,assets:w,sign:g=>(n?.(95,null,"sign"),Ht(e.id,g)),onProgress:(g,$,B)=>n?.(g==="zip"?T+5+Math.round($/Math.max(1,B)*15):80+Math.round($/Math.max(1,B)*14),null,g==="zip"?"assemble":"sign")});n?.(100,null,"sign"),F(b,`${k}.apk`,"application/vnd.android.package-archive")}}else if(t==="ios"){const A=await U(m,1024,"ios");n?.(T+5,null,"assemble");const y=`${k}-ios`,w=Tt(y,{name:a,bundleId:i,version:u,build:E,locale:s,portrait:d,swiftSource:Be,html:C,iconPng:A}),b=await H([...w.map(g=>({...g,compress:!0})),{path:`${y}/AI-DISCLOSURE.txt`,data:L,compress:!0}],(g,$)=>n?.(T+5+Math.round(g/$*30),null,"assemble"));n?.(100,null,"assemble"),F(b,`${y}.zip`,"application/zip")}else{const A=await U(m,256,"rounded");n?.(T+5,null,"assemble");const y=Dt(k,{name:a,gameId:o,launcher:Pe,html:C,iconPng:A,disclosure:Q(e)}),w=await $e(Re(y));n?.(100,null,"assemble"),F(w,`${k}-linux.tar.gz`,"application/gzip")}}finally{m&&"close"in m&&typeof m.close=="function"&&m.close()}return{warnings:p}}export{Ua as exportNativeGame,Yt as nativeGameId};
