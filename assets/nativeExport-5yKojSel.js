import{aiDisclosureText as X}from"./aiDisclosure-Bt-ykkow.js";import{d as x}from"./browserDownload-CQ3nmHki.js";import{l as le,c as P,a as ue,u as k,d as de,b as ee,s as pe,e as ne,f as me,g as he,S as ge,m as fe,r as v,z as Y,h as ye,t as Ae,i as Ee,p as we,j as Se,k as Ce}from"./exporters-BcDqiR0A.js";import{p as ke}from"./projectCover-Dy5--cXH.js";import{h as _e}from"./stage-DMCo8uQ9.js";import"./assetPacks-DrobClq2.js";import"./assetPackBasics-_dd1D0OW.js";import"./assetPackCategories-Cfamh9_H.js";import"./builtInPropThumbnails.generated-BU6_iIA4.js";import"./akarionMedia-BViz8k1D.js";import"./assetLicenses-0Qd4noRF.js";import"./dialogueThemes-CK5BET94.js";import"./live2d-BDXanR4U.js";import"./preload-helper-BXl3LOEh.js";import"./mediaProxy-L28bSEXy.js";import"./live2dOfficialPack-CvS3UP80.js";import"./spineOfficialPack-BMI7BB6c.js";import"./rpgMusic-BtyvoJat.js";import"./newAssetPacks-CDkb9xEO.js";import"./titleScreen-eeVEKEoP.js";import"./store-CnXlEGcs.js";import"./rpg-core-BnXcO58o.js";import"./react-core-C2Wt-jzg.js";import"./index-Cxk6Veis.js";import"./textCodes-B8DKn4Lc.js";import"./larch-math-D2H1mtik.js";import"./inventoryCatalog-waO_1DvY.js";import"./builtInPlugins-mVO6jSir.js";import"./pluginManifest-8oFH3crG.js";import"./pluginCategories-DcR4tGi6.js";import"./plugin-CH1U4UeT.js";import"./persistence-C5mknZV4.js";import"./compression-NJe3JlLV.js";import"./plugins-DWQWadFC.js";import"./soundEffects-B7CjTsT_.js";import"./icons-CGwS_83L.js";import"./icons-landing-CcZGBtAo.js";import"./paidBasics-12uspfYE.js";import"./importedNodes-P7x9sJ_u.js";import"./preferences-ly2dHSrT.js";import"./nodeGroups-CNYoWWMg.js";import"./uiSkills-Ce2H8Lf9.js";import"./billingStatus-dyVerBTO.js";import"./pluginStorage-DPJEDr-S.js";import"./historyBudget-BbK5UjkQ.js";import"./mediaUpload-CVaftq_M.js";import"./activeProject-CBTVr7md.js";import"./backgroundShade-BWN4KWt-.js";import"./inGameLanguage-dT9zbjMt.js";import"./pixelFxInfo-BsD11Ef1.js";import"./cgHint-B87hnCLu.js";import"./playOnce-CsSENCza.js";import"./mediaCors-DvGpai7W.js";import"./rpgL10n-BSwSkxbe.js";import"./sceneL10n-BpPHOFSu.js";import"./cursorThemes-CVsTIQyJ.js";import"./interfaceAssets-eMQ-gBr3.js";import"./pluginFont-DJCV6ZfA.js";import"./larchPptCard-BGVQUZGh.js";import"./inventoryLibrary-a3OT9bjZ.js";import"./rpgLibrary-Bltb1NIE.js";import"./rpgSheet-DuIUH-v_.js";import"./rpg-skill-gates-DpFWxWZK.js";import"./inventoryInstantCards-BvoEemHf.js";import"./cursorLeaves-CaARTwOm.js";import"./stageText-BjE-BZGr.js";import"./stageTyping-CifSZkLY.js";import"./stageModel--x39YmbL.js";import"./sideScrollCard-DREkIK5J.js";import"./webGameCard-Cdcd1446.js";import"./hostLite-BfMsCZ2O.js";import"./formShapes-DbyZDIZm.js";import"./builtInUrl-BMyuNl5q.js";import"./heroMeta-DpIZxdiV.js";import"./eventVideo-DDcrv48T.js";import"./gameCard-DA55TqK4.js";import"./rpgPixelFx-C1M4xldZ.js";import"./boards-BEJHAZm3.js";import"./VideoPlayback-BG2OjUKG.js";import"./videoPlayback-D2B6ls3B.js";import"./clickAudio-B1rvBzH4.js";import"./pluginReplay-DsgrrQLY.js";const be=`// Larch 遊戲的 iOS／iPadOS 播放器。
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
`,Ie=`#!/bin/sh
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
`,$e=26,z=35,Re="http://schemas.android.com/apk/res/android",Ne={theme:16842752,label:16842753,icon:16842754,name:16842755,exported:16842768,screenOrientation:16842782,configChanges:16842783,drawable:16843161,minSdkVersion:16843276,versionCode:16843291,versionName:16843292,targetSdkVersion:16843376,allowBackup:16843392,hardwareAccelerated:16843475,isGame:16843764,roundIcon:16844076,appCategory:16844101,compileSdkVersion:16844146,compileSdkVersionCodename:16844147},Te=16974122,Le=1342242815,Oe=6,De=7,ve=1,Be=2,Pe=3,Ue=256,xe=257,Me=258,Fe=259,Ge=384,Ve=512,We=513,Xe=514,Ye=1,te=3,ze=16,je=17,He=18;class I{chunks=[];size=0;bytes(n){return this.chunks.push(n),this.size+=n.length,this}u8(n){return this.bytes(Uint8Array.of(n&255))}u16(n){const t=new Uint8Array(2);return new DataView(t.buffer).setUint16(0,n,!0),this.bytes(t)}u32(n){const t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,n>>>0,!0),this.bytes(t)}zeros(n){return this.bytes(new Uint8Array(n))}done(){return P(this.chunks)}}function L(e,n,t,i){return new I().u16(e).u16(n).u32(8+t.length+i.length).bytes(t).bytes(i).done()}function G(e){const n=new I,t=[];for(const l of e){t.push(n.size);const a=l.length;a>32767?n.u16(32768|a>>>16).u16(a&65535):n.u16(a);for(let s=0;s<a;s+=1)n.u16(l.charCodeAt(s));n.u16(0)}n.size%4&&n.zeros(4-n.size%4);const i=new I().u32(e.length).u32(0).u32(0).u32(28+e.length*4).u32(0).done(),o=new I;for(const l of t)o.u32(l);return o.bytes(n.done()),L(ve,28,i,o.done())}const T=e=>({type:"string",value:e}),B=e=>({type:"int",value:e}),Ke=e=>({type:"hex",value:e}),M=e=>({type:"bool",value:e}),U=e=>({type:"ref",value:e});function F(e){if(!e.android)return 0;const n=Ne[e.name];if(!n)throw new Error(`未知的 Android 屬性 ${e.name}`);return n}function ie(e){const n=[],t=[],i=[],o=new Map,l=c=>{for(const p of c.attributes){const f=F(p);f&&!t.includes(f)&&(t.push(f),n.push(p.name))}c.children?.forEach(l)};l(e);const a=t.map((c,p)=>[c,n[p]]).sort((c,p)=>c[0]-p[0]);t.splice(0,t.length,...a.map(([c])=>c)),n.splice(0,n.length,...a.map(([,c])=>c));const s=c=>{let p=o.get(c);return p===void 0&&(p=n.length+i.length,i.push(c),o.set(c,p)),p},d=c=>c.android?t.indexOf(F(c)):s(c.name),y=s("android"),u=s(Re);let E=1;const w=[],b=(c,p)=>{const f=new I().u32(E).u32(4294967295).done();w.push(L(c,16,f,p))},N=c=>{const p=[...c.attributes].sort((C,m)=>{const A=F(C),$=F(m);return A&&$?A-$:A||$?A?-1:1:C.name<m.name?-1:C.name>m.name?1:0}),f=new I().u32(4294967295).u32(s(c.name)).u16(20).u16(20).u16(p.length).u16(0).u16(0).u16(0);for(const C of p){const m=C.value,A=m.type==="string"?s(m.value):4294967295,[$,D]=m.type==="string"?[te,A]:m.type==="int"?[ze,m.value]:m.type==="hex"?[je,m.value]:m.type==="bool"?[He,m.value?4294967295:0]:[Ye,m.value];f.u32(C.android?u:4294967295).u32(d(C)).u32(A).u16(8).u8(0).u8($).u32(D)}b(Me,f.done()),E+=1,c.children?.forEach(N),b(Fe,new I().u32(4294967295).u32(s(c.name)).done())};b(Ue,new I().u32(y).u32(u).done()),N(e),b(xe,new I().u32(y).u32(u).done());const h=G([...n,...i]),S=new I;for(const c of t)S.u32(c);const _=L(Ge,8,new Uint8Array(0),S.done());return L(Pe,8,new Uint8Array(0),P([h,_,...w]))}const j=2130771968,qe=2130771969,Je=2130771970;function Ze(e){return ie({name:"manifest",attributes:[{name:"versionCode",android:!0,value:B(e.versionCode)},{name:"versionName",android:!0,value:T(e.versionName)},{name:"compileSdkVersion",android:!0,value:B(z)},{name:"compileSdkVersionCodename",android:!0,value:T("15")},{name:"package",value:T(e.packageName)}],children:[{name:"uses-sdk",attributes:[{name:"minSdkVersion",android:!0,value:B($e)},{name:"targetSdkVersion",android:!0,value:B(z)}]},{name:"uses-permission",attributes:[{name:"name",android:!0,value:T("android.permission.INTERNET")}]},{name:"application",attributes:[{name:"theme",android:!0,value:U(Te)},{name:"label",android:!0,value:T(e.label)},{name:"icon",android:!0,value:U(j)},{name:"allowBackup",android:!0,value:M(!0)},{name:"hardwareAccelerated",android:!0,value:M(!0)},{name:"isGame",android:!0,value:M(!0)},{name:"roundIcon",android:!0,value:U(j)},{name:"appCategory",android:!0,value:B(0)}],children:[{name:"activity",attributes:[{name:"name",android:!0,value:T("ink.larch.player.MainActivity")},{name:"exported",android:!0,value:M(!0)},{name:"screenOrientation",android:!0,value:B(e.portrait?De:Oe)},{name:"configChanges",android:!0,value:Ke(Le)}],children:[{name:"intent-filter",attributes:[],children:[{name:"action",attributes:[{name:"name",android:!0,value:T("android.intent.action.MAIN")}]},{name:"category",attributes:[{name:"name",android:!0,value:T("android.intent.category.LAUNCHER")}]}]}]}]}]})}function Qe(){return ie({name:"adaptive-icon",attributes:[],children:[{name:"background",attributes:[{name:"drawable",android:!0,value:U(qe)}]},{name:"foreground",attributes:[{name:"drawable",android:!0,value:U(Je)}]}]})}const W=[{qualifier:"mdpi",density:160,size:48},{qualifier:"hdpi",density:240,size:72},{qualifier:"xhdpi",density:320,size:96},{qualifier:"xxhdpi",density:480,size:144},{qualifier:"xxxhdpi",density:640,size:192}],H=432,en=65534;function nn(e,n){const t=new Uint8Array(64),i=new DataView(t.buffer);return i.setUint32(0,64,!0),i.setUint16(14,e,!0),i.setUint16(24,n,!0),t}function tn(e){const n=["ic_launcher","ic_launcher_background","ic_launcher_foreground"],t=W.map(({qualifier:h,density:S})=>({density:S,sdk:4,entries:[{key:0,path:`res/mipmap-${h}-v4/ic_launcher.png`},h==="xxxhdpi"?{key:1,path:"res/mipmap-xxxhdpi-v4/ic_launcher_background.png"}:null,h==="xxxhdpi"?{key:2,path:"res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png"}:null]}));t.push({density:en,sdk:26,entries:[{key:0,path:"res/mipmap-anydpi-v26/ic_launcher.xml"},null,null]});const i=t.flatMap(h=>h.entries.flatMap(S=>S?[S.path]:[])),o=G(i),l=G(["mipmap"]),a=G(n),s=new I().u8(1).u8(0).u16(0).u32(n.length).done(),d=new I;for(let h=0;h<n.length;h+=1)d.u32(1280);const y=L(Xe,16,s,d.done()),u=t.map(h=>{const S=new I,_=new I;for(const f of h.entries){if(!f){S.u32(4294967295);continue}S.u32(_.size),_.u16(8).u16(0).u32(f.key).u16(8).u8(0).u8(te).u32(i.indexOf(f.path))}const c=84,p=new I().u8(1).u8(0).u16(0).u32(n.length).u32(c+n.length*4).bytes(nn(h.density,h.sdk)).done();return L(We,c,p,P([S.done(),_.done()]))}),E=new Uint8Array(256);for(let h=0;h<Math.min(127,e.length);h+=1)new DataView(E.buffer).setUint16(h*2,e.charCodeAt(h),!0);const w=288,b=new I().u32(127).bytes(E).u32(w).u32(1).u32(w+l.length).u32(n.length).u32(0).done(),N=L(Ve,w,b,P([l,a,y,...u]));return L(Be,12,new I().u32(1).done(),P([o,N]))}const K=1024*1024;async function q(e){return new Uint8Array(await crypto.subtle.digest("SHA-256",e))}async function an(e,n){const t=e.reduce((l,a)=>l+Math.ceil((a instanceof Blob?a.size:a.length)/K),0),i=[];for(const l of e)for await(const a of ue(l,K)){const s=new Uint8Array(5+a.length);s[0]=165,new DataView(s.buffer).setUint32(1,a.length,!0),s.set(a,5),i.push(await q(s)),n?.(i.length,t)}const o=new Uint8Array(5+i.length*32);return o[0]=90,new DataView(o.buffer).setUint32(1,i.length,!0),i.forEach((l,a)=>o.set(l,5+a*32)),q(o)}async function rn(e){const t=[{path:"AndroidManifest.xml",data:Ze(e),compress:!0},{path:"classes.dex",data:e.dex,compress:!0},{path:"resources.arsc",data:tn(e.packageName),align:4},{path:"res/mipmap-anydpi-v26/ic_launcher.xml",data:Qe(),compress:!0},...W.map(({qualifier:d,size:y})=>{const u=e.icons.legacy.get(y);if(!u)throw new Error(`缺少 ${y}px 的 Android 圖示`);return{path:`res/mipmap-${d}-v4/ic_launcher.png`,data:u,align:4}}),{path:"res/mipmap-xxxhdpi-v4/ic_launcher_background.png",data:e.icons.background,align:4},{path:"res/mipmap-xxxhdpi-v4/ic_launcher_foreground.png",data:e.icons.foreground,align:4},...e.assets.map(d=>({path:`assets/game/${d.path}`,data:d.data,compress:/\.(html?|js|css|json|txt|svg)$/i.test(d.path),align:4}))],i=await le(t,(d,y)=>e.onProgress?.("zip",d,y)),o=new Blob(i.body),l=await an([o,i.centralDirectory,i.end],(d,y)=>e.onProgress?.("digest",d,y)),a=await e.sign(l);if(a.length<32||new TextDecoder().decode(a.subarray(a.length-16))!=="APK Sig Block 42")throw new Error("APK 簽章回傳的格式不對");const s=i.end.slice();return new DataView(s.buffer).setUint32(16,i.bodySize+a.length,!0),[o,a,i.centralDirectory,s]}const g="LarchGame",J=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),r={project:"4C4152434800000000000001",projectConfigs:"4C4152434800000000000002",projectDebug:"4C4152434800000000000003",projectRelease:"4C4152434800000000000004",target:"4C4152434800000000000005",targetConfigs:"4C4152434800000000000006",targetDebug:"4C4152434800000000000007",targetRelease:"4C4152434800000000000008",sources:"4C4152434800000000000009",frameworks:"4C415243480000000000000A",resources:"4C415243480000000000000B",mainGroup:"4C415243480000000000000C",gameGroup:"4C415243480000000000000D",productsGroup:"4C415243480000000000000E",product:"4C415243480000000000000F",swiftRef:"4C4152434800000000000010",plistRef:"4C4152434800000000000011",htmlRef:"4C4152434800000000000012",assetsRef:"4C4152434800000000000013",swiftBuild:"4C4152434800000000000014",htmlBuild:"4C4152434800000000000015",assetsBuild:"4C4152434800000000000016"};function on(e){const n=i=>{const o={ALWAYS_SEARCH_USER_PATHS:"NO",CLANG_ANALYZER_NONNULL:"YES",CLANG_CXX_LANGUAGE_STANDARD:'"gnu++20"',CLANG_ENABLE_MODULES:"YES",CLANG_ENABLE_OBJC_ARC:"YES",CLANG_WARN_BLOCK_CAPTURE_AUTORELEASING:"YES",CLANG_WARN_BOOL_CONVERSION:"YES",CLANG_WARN_COMMA:"YES",CLANG_WARN_CONSTANT_CONVERSION:"YES",CLANG_WARN_DIRECT_OBJC_ISA_USAGE:"YES_ERROR",CLANG_WARN_DOCUMENTATION_COMMENTS:"YES",CLANG_WARN_EMPTY_BODY:"YES",CLANG_WARN_ENUM_CONVERSION:"YES",CLANG_WARN_INFINITE_RECURSION:"YES",CLANG_WARN_INT_CONVERSION:"YES",CLANG_WARN_NON_LITERAL_NULL_CONVERSION:"YES",CLANG_WARN_OBJC_LITERAL_CONVERSION:"YES",CLANG_WARN_OBJC_ROOT_CLASS:"YES_ERROR",CLANG_WARN_RANGE_LOOP_ANALYSIS:"YES",CLANG_WARN_STRICT_PROTOTYPES:"YES",CLANG_WARN_SUSPICIOUS_MOVE:"YES",CLANG_WARN_UNREACHABLE_CODE:"YES",CLANG_WARN__DUPLICATE_METHOD_MATCH:"YES",COPY_PHASE_STRIP:"NO",DEBUG_INFORMATION_FORMAT:i?"dwarf":'"dwarf-with-dsym"',ENABLE_NS_ASSERTIONS:i?"YES":"NO",ENABLE_STRICT_OBJC_MSGSEND:"YES",ENABLE_USER_SCRIPT_SANDBOXING:"YES",GCC_C_LANGUAGE_STANDARD:"gnu17",GCC_NO_COMMON_BLOCKS:"YES",GCC_WARN_64_TO_32_BIT_CONVERSION:"YES",GCC_WARN_ABOUT_RETURN_TYPE:"YES_ERROR",GCC_WARN_UNDECLARED_SELECTOR:"YES",GCC_WARN_UNINITIALIZED_AUTOS:"YES_AGGRESSIVE",GCC_WARN_UNUSED_FUNCTION:"YES",GCC_WARN_UNUSED_VARIABLE:"YES",IPHONEOS_DEPLOYMENT_TARGET:"15.0",MTL_ENABLE_DEBUG_INFO:i?"INCLUDE_SOURCE":"NO",SDKROOT:"iphoneos",...i?{ENABLE_TESTABILITY:"YES",GCC_DYNAMIC_NO_PIC:"NO",GCC_OPTIMIZATION_LEVEL:"0",GCC_PREPROCESSOR_DEFINITIONS:`(
					"DEBUG=1",
					"$(inherited)",
				)`,ONLY_ACTIVE_ARCH:"YES",SWIFT_ACTIVE_COMPILATION_CONDITIONS:'"DEBUG $(inherited)"',SWIFT_OPTIMIZATION_LEVEL:'"-Onone"'}:{SWIFT_COMPILATION_MODE:"wholemodule",VALIDATE_PRODUCT:"YES"}};return Object.keys(o).sort().map(l=>`				${l} = ${o[l]};
`).join("")},t=`				ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon;
				CODE_SIGN_STYLE = Automatic;
				CURRENT_PROJECT_VERSION = ${e.build};
				DEVELOPMENT_TEAM = "";
				GENERATE_INFOPLIST_FILE = NO;
				INFOPLIST_FILE = ${g}/Info.plist;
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
		${r.swiftBuild} /* ${g}.swift in Sources */ = {isa = PBXBuildFile; fileRef = ${r.swiftRef} /* ${g}.swift */; };
		${r.htmlBuild} /* game.html in Resources */ = {isa = PBXBuildFile; fileRef = ${r.htmlRef} /* game.html */; };
		${r.assetsBuild} /* Assets.xcassets in Resources */ = {isa = PBXBuildFile; fileRef = ${r.assetsRef} /* Assets.xcassets */; };
/* End PBXBuildFile section */

/* Begin PBXFileReference section */
		${r.product} /* ${g}.app */ = {isa = PBXFileReference; explicitFileType = wrapper.application; includeInIndex = 0; path = ${g}.app; sourceTree = BUILT_PRODUCTS_DIR; };
		${r.swiftRef} /* ${g}.swift */ = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = ${g}.swift; sourceTree = "<group>"; };
		${r.plistRef} /* Info.plist */ = {isa = PBXFileReference; lastKnownFileType = text.plist.xml; path = Info.plist; sourceTree = "<group>"; };
		${r.htmlRef} /* game.html */ = {isa = PBXFileReference; lastKnownFileType = text.html; path = game.html; sourceTree = "<group>"; };
		${r.assetsRef} /* Assets.xcassets */ = {isa = PBXFileReference; lastKnownFileType = folder.assetcatalog; path = Assets.xcassets; sourceTree = "<group>"; };
/* End PBXFileReference section */

/* Begin PBXFrameworksBuildPhase section */
		${r.frameworks} /* Frameworks */ = {
			isa = PBXFrameworksBuildPhase;
			buildActionMask = 2147483647;
			files = (
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXFrameworksBuildPhase section */

/* Begin PBXGroup section */
		${r.mainGroup} = {
			isa = PBXGroup;
			children = (
				${r.gameGroup} /* ${g} */,
				${r.productsGroup} /* Products */,
			);
			sourceTree = "<group>";
		};
		${r.gameGroup} /* ${g} */ = {
			isa = PBXGroup;
			children = (
				${r.swiftRef} /* ${g}.swift */,
				${r.htmlRef} /* game.html */,
				${r.assetsRef} /* Assets.xcassets */,
				${r.plistRef} /* Info.plist */,
			);
			path = ${g};
			sourceTree = "<group>";
		};
		${r.productsGroup} /* Products */ = {
			isa = PBXGroup;
			children = (
				${r.product} /* ${g}.app */,
			);
			name = Products;
			sourceTree = "<group>";
		};
/* End PBXGroup section */

/* Begin PBXNativeTarget section */
		${r.target} /* ${g} */ = {
			isa = PBXNativeTarget;
			buildConfigurationList = ${r.targetConfigs} /* Build configuration list for PBXNativeTarget "${g}" */;
			buildPhases = (
				${r.sources} /* Sources */,
				${r.frameworks} /* Frameworks */,
				${r.resources} /* Resources */,
			);
			buildRules = (
			);
			dependencies = (
			);
			name = ${g};
			productName = ${g};
			productReference = ${r.product} /* ${g}.app */;
			productType = "com.apple.product-type.application";
		};
/* End PBXNativeTarget section */

/* Begin PBXProject section */
		${r.project} /* Project object */ = {
			isa = PBXProject;
			attributes = {
				BuildIndependentTargetsInParallel = 1;
				LastSwiftUpdateCheck = 1600;
				LastUpgradeCheck = 1600;
				TargetAttributes = {
					${r.target} = {
						CreatedOnToolsVersion = 16.0;
					};
				};
			};
			buildConfigurationList = ${r.projectConfigs} /* Build configuration list for PBXProject "${g}" */;
			compatibilityVersion = "Xcode 14.0";
			developmentRegion = en;
			hasScannedForEncodings = 0;
			knownRegions = (
				en,
				Base,
				"zh-Hant",
			);
			mainGroup = ${r.mainGroup};
			productRefGroup = ${r.productsGroup} /* Products */;
			projectDirPath = "";
			projectRoot = "";
			targets = (
				${r.target} /* ${g} */,
			);
		};
/* End PBXProject section */

/* Begin PBXResourcesBuildPhase section */
		${r.resources} /* Resources */ = {
			isa = PBXResourcesBuildPhase;
			buildActionMask = 2147483647;
			files = (
				${r.htmlBuild} /* game.html in Resources */,
				${r.assetsBuild} /* Assets.xcassets in Resources */,
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXResourcesBuildPhase section */

/* Begin PBXSourcesBuildPhase section */
		${r.sources} /* Sources */ = {
			isa = PBXSourcesBuildPhase;
			buildActionMask = 2147483647;
			files = (
				${r.swiftBuild} /* ${g}.swift in Sources */,
			);
			runOnlyForDeploymentPostprocessing = 0;
		};
/* End PBXSourcesBuildPhase section */

/* Begin XCBuildConfiguration section */
		${r.projectDebug} /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${n(!0)}			};
			name = Debug;
		};
		${r.projectRelease} /* Release */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${n(!1)}			};
			name = Release;
		};
		${r.targetDebug} /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${t}			};
			name = Debug;
		};
		${r.targetRelease} /* Release */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
${t}			};
			name = Release;
		};
/* End XCBuildConfiguration section */

/* Begin XCConfigurationList section */
		${r.projectConfigs} /* Build configuration list for PBXProject "${g}" */ = {
			isa = XCConfigurationList;
			buildConfigurations = (
				${r.projectDebug} /* Debug */,
				${r.projectRelease} /* Release */,
			);
			defaultConfigurationIsVisible = 0;
			defaultConfigurationName = Release;
		};
		${r.targetConfigs} /* Build configuration list for PBXNativeTarget "${g}" */ = {
			isa = XCConfigurationList;
			buildConfigurations = (
				${r.targetDebug} /* Debug */,
				${r.targetRelease} /* Release */,
			);
			defaultConfigurationIsVisible = 0;
			defaultConfigurationName = Release;
		};
/* End XCConfigurationList section */
	};
	rootObject = ${r.project} /* Project object */;
}
`}function sn(){const e=`<BuildableReference
               BuildableIdentifier = "primary"
               BlueprintIdentifier = "${r.target}"
               BuildableName = "${g}.app"
               BlueprintName = "${g}"
               ReferencedContainer = "container:${g}.xcodeproj">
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
`}function cn(e){const n=e.portrait?["UIInterfaceOrientationPortrait","UIInterfaceOrientationPortraitUpsideDown"]:["UIInterfaceOrientationLandscapeLeft","UIInterfaceOrientationLandscapeRight"],t=i=>`	<array>
${i.map(o=>`		<string>${o}</string>`).join(`
`)}
	</array>`;return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>$(DEVELOPMENT_LANGUAGE)</string>
	<key>CFBundleDisplayName</key>
	<string>${J(e.name)}</string>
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
	<string>${J(e.locale)}</string>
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
${t(n)}
	<key>UISupportedInterfaceOrientations~ipad</key>
${t(n)}
</dict>
</plist>
`}function ln(e){return[`${e.name} · iOS／iPadOS（Xcode 專案）`,"","需要：一台 Mac、Xcode 16 以上、一個 Apple 帳號（免費的也可以先裝到自己的手機上玩）。","","1. 解壓縮，按兩下 LarchGame.xcodeproj，用 Xcode 打開。","2. 左邊點最上面的 LarchGame →「Signing & Capabilities」→ Team 選你自己的 Apple 帳號。","   如果 Xcode 說 Bundle Identifier 已被使用，把它改成你自己的，例如 com.你的名字.遊戲名。","3. 上方選你的 iPhone／iPad（用線接上，第一次要在手機的「設定 → 隱私權與安全性」開啟開發者模式），按 ▶︎。","   免費帳號裝的 App 七天後要重新按一次 ▶︎；付費的 Apple Developer Program 沒有這個限制。","4. 要上架 App Store 或 TestFlight：選單 Product → Archive，再依 Xcode 的指示上傳。","","圖示在 LarchGame/Assets.xcassets/AppIcon.appiconset，想換就直接換那張 1024×1024 的圖。","更新遊戲內容：回 Larch 重新匯出，用新的 LarchGame/game.html 蓋掉舊的再按一次 ▶︎ 即可；玩家的存檔會留著。","",`${e.name} · iOS / iPadOS (Xcode project)`,"","You need a Mac, Xcode 16 or later, and an Apple Account (a free one is enough to play on your own device).","1. Unzip and open LarchGame.xcodeproj in Xcode.","2. Select the LarchGame target → Signing & Capabilities → choose your Team. Change the Bundle Identifier if Xcode says it is taken.","3. Pick your iPhone or iPad as the run destination and press Run. (Enable Developer Mode on the device the first time.)","4. To ship on the App Store or TestFlight: Product → Archive, then follow the upload steps.","To update the game, export again from Larch and replace LarchGame/game.html. Player saves are kept."].join(`
`)}function un(e,n){const t=l=>k(`${JSON.stringify(l,null,2)}
`),i=`${e}/${g}`,o=`${i}/Assets.xcassets`;return[{path:`${e}/README.txt`,data:k(ln(n))},{path:`${e}/${g}.xcodeproj/project.pbxproj`,data:k(on(n))},{path:`${e}/${g}.xcodeproj/xcshareddata/xcschemes/${g}.xcscheme`,data:k(sn())},{path:`${i}/${g}.swift`,data:k(n.swiftSource)},{path:`${i}/Info.plist`,data:k(cn(n))},{path:`${i}/game.html`,data:n.html},{path:`${o}/Contents.json`,data:t({info:{author:"xcode",version:1}})},{path:`${o}/AppIcon.appiconset/Contents.json`,data:t({images:[{filename:"AppIcon.png",idiom:"universal",platform:"ios",size:"1024x1024"}],info:{author:"xcode",version:1}})},{path:`${o}/AppIcon.appiconset/AppIcon.png`,data:n.iconPng},{path:`${o}/LaunchBackground.colorset/Contents.json`,data:t({colors:[{color:{"color-space":"srgb",components:{alpha:"1.000",blue:"0.000",green:"0.000",red:"0.000"}},idiom:"universal"}],info:{author:"xcode",version:1}})}]}const ae=e=>e.replace(/[\u0000-\u001f\u007f]+/g," ").trim();function re(e){return ae(e).replace(/[/\\]+/g,"-").replace(/^\.+/,"").slice(0,80).trim()||"Larch Game"}function dn(e){return[`${e.name} · Linux`,"","怎麼開始玩：","- GNOME（Ubuntu、Fedora 預設）：在資料夾裡對 play.sh 按右鍵 →「以程式執行」（Run as a Program）。",`- KDE、XFCE、Cinnamon：直接按兩下「${re(e.name)}.desktop」，第一次會問要不要信任它。`,"- 終端機：cd 到這個資料夾，執行 ./play.sh","","遊戲會用電腦上的 Chrome、Chromium、Edge、Brave 或 Vivaldi 開成獨立視窗（沒有網址列）；都沒有的話用 Firefox。","想把遊戲放進應用程式選單：在終端機執行 ./play.sh --install（移除用 ./play.sh --uninstall）。","存檔跟著瀏覽器的資料放在 ~/.local/share/larch-games/ 底下；換一個瀏覽器開，存檔不會跟過去。","整個資料夾要放在一起，game.html 就是遊戲本體。","","How to play:","- GNOME (Ubuntu, Fedora): right-click play.sh in this folder → Run as a Program.","- KDE, XFCE, Cinnamon: double-click the .desktop file and trust it the first time.","- Terminal: ./play.sh","The game opens as its own window in Chrome, Chromium, Edge, Brave or Vivaldi, falling back to Firefox.","Add it to your applications menu with ./play.sh --install (remove with --uninstall).","Saves are kept with the browser data under ~/.local/share/larch-games/."].join(`
`)}function pn(e,n){if(!/^[a-z0-9]+$/.test(n.gameId))throw new Error("遊戲識別碼格式不對");if(!n.launcher.includes("__LARCH_GAME_ID__"))throw new Error("Linux 啟動程式少了識別碼欄位");const t=ae(n.name)||"Larch Game",i=["[Desktop Entry]","Type=Application","Version=1.0",`Name=${t}`,"Comment=Made with Larch",'Exec=sh -c "exec \\\\"\\\\$(dirname \\\\"\\\\$1\\\\")/play.sh\\\\"" sh %k',"Icon=applications-games","Terminal=false","Categories=Game;",`StartupWMClass=larch-${n.gameId}`,""].join(`
`);return[{path:e,directory:!0},{path:`${e}/play.sh`,data:k(n.launcher.split("__LARCH_GAME_ID__").join(n.gameId)),mode:493},{path:`${e}/${re(t)}.desktop`,data:k(i),mode:493},{path:`${e}/game.html`,data:n.html},{path:`${e}/icon.png`,data:n.iconPng},{path:`${e}/README.txt`,data:k(dn(n))},{path:`${e}/AI-DISCLOSURE.txt`,data:k(n.disclosure)}]}const mn="ink.larch.game.g00000000000000000000000",oe="LarchPlayer",O=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Z=(e,n)=>`<data>
${n}${ee(e)}
${n}</data>`;function hn(e){const n=O(e.name);return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>${e.locale.toLowerCase().startsWith("zh")?"zh_TW":"en"}</string>
	<key>CFBundleDisplayName</key>
	<string>${n}</string>
	<key>CFBundleExecutable</key>
	<string>${oe}</string>
	<key>CFBundleIconFile</key>
	<string>AppIcon</string>
	<key>CFBundleIdentifier</key>
	<string>${O(e.bundleId)}</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>${n}</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>${O(e.version)}</string>
	<key>CFBundleSupportedPlatforms</key>
	<array>
		<string>MacOSX</string>
	</array>
	<key>CFBundleVersion</key>
	<string>${O(e.build)}</string>
	<key>LSApplicationCategoryType</key>
	<string>public.app-category.games</string>
	<key>LSMinimumSystemVersion</key>
	<string>11.0</string>
	<key>LarchLocale</key>
	<string>${O(e.locale)}</string>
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
`}const gn=`	<key>rules</key>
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
`,fn=(e,n)=>e<n?-1:e>n?1:0;function yn(e){const n=[...e].sort((o,l)=>fn(o.path,l.path)),t=n.map(o=>`		<key>${O(o.path)}</key>
		${Z(o.sha1,"		")}`).join(`
`),i=n.map(o=>`		<key>${O(o.path)}</key>
		<dict>
			<key>hash2</key>
			${Z(o.sha256,"			")}
		</dict>`).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>files</key>
	<dict>
${t}
	</dict>
	<key>files2</key>
	<dict>
${i}
	</dict>
${gn}</dict>
</plist>
`}const An=4208856256,En=4208856066,wn=29;function Sn(e,n,t,i){const o=k(n),l=k(mn);if(o.length!==l.length)throw new Error("macOS 識別碼長度不符");const a=e.slice(),s=new DataView(a.buffer,a.byteOffset,a.byteLength),d=[];if(s.getUint32(0)===3405691582){const u=s.getUint32(4);for(let E=0;E<u;E+=1)d.push(s.getUint32(8+E*20+8))}else if(s.getUint32(0,!0)===4277009103)d.push(0);else throw new Error("macOS 播放器外殼格式不對");let y=0;for(const u of d){if(s.getUint32(u,!0)!==4277009103)throw new Error("macOS 播放器外殼格式不對");const E=s.getUint32(u+16,!0);let w=u+32,b=-1;for(let h=0;h<E;h+=1)s.getUint32(w,!0)===wn&&(b=u+s.getUint32(w+8,!0)),w+=s.getUint32(w+4,!0);if(b<0||s.getUint32(b)!==An)throw new Error("macOS 播放器外殼沒有簽章");const N=s.getUint32(b+8);for(let h=0;h<N;h+=1){const S=s.getUint32(b+12+h*8),_=b+s.getUint32(b+16+h*8);if(!(S===0||S>=4096&&S<4101)||s.getUint32(_)!==En)continue;const c=s.getUint32(_+16),p=s.getUint32(_+20),f=s.getUint32(_+24),C=a[_+36],m=a[_+37],A=a.subarray(_+p,_+p+l.length+1);if(A[l.length]!==0||!l.every((D,ce)=>A[ce]===D))throw new Error("macOS 播放器外殼的識別碼對不上");if(f<3)throw new Error("macOS 播放器外殼沒有資源封條");const $=D=>{if(m===1)return pe(D);if(m===2||m===3)return ne(D);throw new Error(`macOS 播放器外殼用了不支援的雜湊（${m}）`)};a.set(o,_+p),a.set($(t).subarray(0,C),_+c-1*C),a.set($(i).subarray(0,C),_+c-3*C),y+=1}}if(!y)throw new Error("macOS 播放器外殼沒有 CodeDirectory");return a}async function Cn(e,n){const t=k(hn(n)),i=n.resources.reduce((u,E)=>u+(E.data instanceof Blob?E.data.size:E.data.length),0);let o=0;const l=[];for(const u of n.resources){const E=await de(u.data,{crc:!0,sha1:!0,sha256:!0},w=>n.onHashed?.(o+w,i));o+=E.size,l.push({path:u.path,data:u.data,sha1:E.sha1,sha256:E.sha256,crc:E.crc})}const a=k(yn(l.map(u=>({path:`Resources/${u.path}`,sha1:u.sha1,sha256:u.sha256})))),s=Sn(n.shell,n.bundleId,t,a),d=`${e}/Contents`,y=new Set([e,d,`${d}/MacOS`,`${d}/Resources`,`${d}/_CodeSignature`]);for(const u of l){const E=u.path.split("/").slice(0,-1);for(let w=1;w<=E.length;w+=1)y.add(`${d}/Resources/${E.slice(0,w).join("/")}`)}return[...[...y].map(u=>({path:u,directory:!0})),{path:`${d}/Info.plist`,data:t,compress:!0},{path:`${d}/PkgInfo`,data:k("APPL????")},{path:`${d}/MacOS/${oe}`,data:s,mode:493,compress:!0},...l.map(u=>({path:`${d}/Resources/${u.path}`,data:u.data,crc:u.crc})),{path:`${d}/_CodeSignature/CodeResources`,data:a,compress:!0}]}function kn(e){const t=[["icp4",16],["icp5",32],["icp6",64],["ic07",128],["ic08",256],["ic09",512],["ic10",1024],["ic11",32],["ic12",64],["ic13",256],["ic14",512]].filter(([,a])=>e.has(a)).map(([a,s])=>{const d=e.get(s),y=new Uint8Array(8+d.length);return y.set(k(a),0),new DataView(y.buffer).setUint32(4,y.length),y.set(d,8),y}),i=8+t.reduce((a,s)=>a+s.length,0),o=new Uint8Array(i);o.set(k("icns"),0),new DataView(o.buffer).setUint32(4,i);let l=8;for(const a of t)o.set(a,l),l+=a.length;return o}const R=60;function _n(e){return`g${Ee(ne(k(e))).slice(0,23)}`}function bn(e){return e.name.replace(/[\u0000-\u001f\u007f]+/g," ").trim().slice(0,60)||"Larch Game"}function V(e){return e.replace(/[/:\\]+/g,"-").replace(/^\.+/,"").trim().slice(0,60)||"Larch Game"}function In(e=new Date){const n=t=>String(t).padStart(2,"0");return{version:`${e.getFullYear()}.${e.getMonth()+1}.${e.getDate()}`,build:`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}${n(e.getHours())}${n(e.getMinutes())}`,versionCode:Math.max(1,Math.floor((e.getTime()-Date.UTC(2024,0,1))/6e4))}}async function se(e,n){const t=await e.json().catch(()=>({}));return new Error(t.error||n)}async function Q(e){const n=e==="macos"?"macOS":"Android",t=await fetch(`/api/export/native/${e}/shell`);if(!t.ok)throw await se(t,`無法取得 ${n} 播放器，請稍後再試一次。`);return new Uint8Array(await t.arrayBuffer())}async function $n(e,n){const t=await fetch("/api/export/native/android/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({projectId:e,digest:ee(n)})});if(!t.ok)throw await se(t,"無法替 APK 簽章，請稍後再試一次。");const i=await t.json();if(!i.block)throw new Error("無法替 APK 簽章，請稍後再試一次。");return Se(i.block)}const Rn=e=>we([e.settings.faviconUrl,ke(e)],Ce);function Nn(e){return[`${e} · macOS`,"",`1. 解壓縮，把「${V(e)}.app」拖進「應用程式」資料夾（放在其他地方也可以）。`,"2. 第一次打開：按兩下後如果出現「Apple 無法驗證⋯⋯是否包含惡意軟體」，先按「完成」，","   再打開「系統設定 → 隱私權與安全性」，捲到最下面，在這個 App 旁邊按「強制打開」並輸入密碼。","   （macOS 12 以前是「系統偏好設定 → 安全性與隱私權 → 一般 → 強制打開」。）之後就能直接按兩下。","   會這樣是因為 App 沒有經過 Apple 公證；公證需要作者自己的 Apple Developer 帳號。","3. Apple 晶片與 Intel 的 Mac 都能玩，需要 macOS 11 以上。","","存檔留在這台 Mac 上。下載新版、把舊的 App 換掉，存檔不會不見。","",`${e} · macOS`,"",`1. Unzip and drag “${V(e)}.app” into Applications (anywhere else works too).`,"2. First launch: if macOS says it cannot verify the app, click Done, then open System Settings →","   Privacy & Security, scroll down and click “Open Anyway” next to this app. After that it opens normally.","   This happens because the app is not notarized by Apple, which needs the author’s own Apple Developer account.","3. Runs on Apple silicon and Intel Macs with macOS 11 or later. Saves stay on this Mac when you replace the app with a newer version."].join(`
`)}async function ai(e,n,t){const i=bn(e),o=_n(e.id),l=`ink.larch.game.${o}`,a=e.locale||"zh-Hant",s=_e(e.settings.resolution),d=s.height>s.width,{version:y,build:u,versionCode:E}=In(),w=me(e.name),b=k(X(e));t?.(0,null,"shell");const N=n==="mac"?await Q("macos"):n==="android"?await Q("android"):null;t?.(0,null,"media");const h=await he(e,{maxMediaBytes:ge.nativeApp,onMedia:(p,f)=>t?.(f?Math.round(p/f*R):R,f?{done:p,total:f}:null,"media")}),S=new Blob(h.parts,{type:"text/html"}),_=fe(h.missing);t?.(R,null,"icon");const c=await Rn(e);try{if(n==="mac"){const p=new Map;for(const A of[16,32,64,128,256,512,1024])p.set(A,await v(c,A,"mac"));t?.(R+5,null,"sign");const f=`${V(i)}.app`,C=await Cn(f,{shell:N,name:i,bundleId:l,version:y,build:u,locale:a,stage:s,resources:[{path:"game.html",data:S},{path:"AppIcon.icns",data:kn(p)}],onHashed:(A,$)=>t?.(R+5+Math.round(A/Math.max(1,$)*20),null,"sign")});t?.(88,null,"assemble");const m=await Y([...C.map(A=>A.path.endsWith("/game.html")?{...A,compress:!0}:A),{path:"README.txt",data:k(Nn(i)),compress:!0},{path:"AI-DISCLOSURE.txt",data:b,compress:!0}]);t?.(100,null,"assemble"),x(m,`${w}-mac.zip`,"application/zip")}else if(n==="android"){const p=new Map;for(const{size:m}of W)p.set(m,await v(c,m,"rounded"));const f={legacy:p,background:await v(c,H,"adaptive-background"),foreground:await v(c,H,"adaptive-foreground")};t?.(R+5,null,"assemble");const C=await rn({packageName:l,label:i,versionCode:E,versionName:y,portrait:d,dex:N,icons:f,assets:[{path:"index.html",data:S},{path:"AI-DISCLOSURE.txt",data:b}],sign:m=>(t?.(95,null,"sign"),$n(e.id,m)),onProgress:(m,A,$)=>t?.(m==="zip"?R+5+Math.round(A/Math.max(1,$)*15):80+Math.round(A/Math.max(1,$)*14),null,m==="zip"?"assemble":"sign")});t?.(100,null,"sign"),x(C,`${w}.apk`,"application/vnd.android.package-archive")}else if(n==="ios"){const p=await v(c,1024,"ios");t?.(R+5,null,"assemble");const f=`${w}-ios`,C=un(f,{name:i,bundleId:l,version:y,build:u,locale:a,portrait:d,swiftSource:be,html:S,iconPng:p}),m=await Y([...C.map(A=>({...A,compress:!0})),{path:`${f}/AI-DISCLOSURE.txt`,data:b,compress:!0}],(A,$)=>t?.(R+5+Math.round(A/$*30),null,"assemble"));t?.(100,null,"assemble"),x(m,`${f}.zip`,"application/zip")}else{const p=await v(c,256,"rounded");t?.(R+5,null,"assemble");const f=pn(w,{name:i,gameId:o,launcher:Ie,html:S,iconPng:p,disclosure:X(e)}),C=await ye(Ae(f));t?.(100,null,"assemble"),x(C,`${w}-linux.tar.gz`,"application/gzip")}}finally{c&&"close"in c&&typeof c.close=="function"&&c.close()}return{warnings:_}}export{ai as exportNativeGame,_n as nativeGameId};
