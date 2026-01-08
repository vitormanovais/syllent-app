import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import ThingSmartHomeKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    let countryCode = "55"                    // Brazil
    let mockedCountryIso = "BR"               // ISO code for getDefaultRegion

    // --------------------------------------------------
    // MARK: - Convert Objective-C code to Swift
    // --------------------------------------------------

    // 1) Get Tuya region for the given country
    var region = ""

    
    print("🔥 Tuya123??/ ThingSmart SDK started")
    do {
        ThingSmartSDK.sharedInstance().start(
              withAppKey: "rdvmdppr3fa34nf5r9kc",
              secretKey: "cnmjyth8jvgfxfsvw78henxv8dkjt3m4"
          )
        region = ThingSmartUser.sharedInstance().getDefaultRegion(withCountryCode: mockedCountryIso)
    } catch {
        print("An error occurred: \(error)")
    }
    
    print("🔥 Tuya !!!!/ ThingSmart SDK started")
    print("🌍 Region resolved by Tuya: \(region)")
   

    
    reactNativeDelegate = delegate
    reactNativeFactory = factory

    window = UIWindow(frame: UIScreen.main.bounds)

    factory.startReactNative(
      withModuleName: "syllentapp",
      in: window,
      launchOptions: launchOptions
    )

    return true
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
