//
//  TuyaModule.swift
//  syllentapp
//
//  Created by Maison Melotti on 11/12/25.
//


import Foundation
import React
import ThingSmartBaseKit
import ThingSmartDeviceKit
import ThingSmartHomeKit

@objc(TuyaModule)
class TuyaModule: NSObject {

  // React Native: module name
  @objc static func moduleName() -> String! {
    return "TuyaModule"
  }

  override init() {
    super.init()
    print("📱 [iOS Bridge] TuyaModule initialized")
  }

  // ---------------------------------------------------------------------------
  // MARK: - SEND VERIFICATION CODE
  // ---------------------------------------------------------------------------
  @objc func sendVerifyCode(
      _ userName: String,
      region: String,
      countryCode: String,
      resolver: @escaping RCTPromiseResolveBlock,
      rejecter: @escaping RCTPromiseRejectBlock
  ) {
    print("📩 [BRIDGE] Sending verify code to:", userName)

    ThingSmartUser.sharedInstance().sendVerifyCode(
      withUserName: userName,
      region: region,
      countryCode: countryCode,
      type: 1,
      success: {
        print("✅ [BRIDGE] Verification code sent")
        resolver(true)
      },
      failure: { error in
        print("❌ [BRIDGE] Failed to send verify code:", error)
        rejecter("SEND_CODE_ERROR",
                  error?.localizedDescription ?? "Unknown error",
                  error)
      }
    )
  }

  // ---------------------------------------------------------------------------
  // MARK: - REGISTER BY EMAIL
  // ---------------------------------------------------------------------------
  @objc func registerByEmail(
      _ countryCode: String,
      email: String,
      password: String,
      code: String,
      resolver: @escaping RCTPromiseResolveBlock,
      rejecter: @escaping RCTPromiseRejectBlock
  ) {
    print("📝 [BRIDGE] Registering email:", email)

    ThingSmartUser.sharedInstance().register(
      byEmail: countryCode,
      email: email,
      password: password,
      code: code,
      success: {
        print("✅ [BRIDGE] Registration successful for \(email)")
        resolver(true)
      },
      failure: { error in
        print("❌ [BRIDGE] Registration failed:", error)
        rejecter("SEND_CODE_ERROR",
                  error?.localizedDescription ?? "Unknown error",
                  error)
      }
    )
  }

  // ---------------------------------------------------------------------------
  // MARK: - LOGIN BY EMAIL
  // ---------------------------------------------------------------------------
  @objc func login(
      _ countryCode: String,
      email: String,
      password: String,
      resolver: @escaping RCTPromiseResolveBlock,
      rejecter: @escaping RCTPromiseRejectBlock
  ) {
    print("🔐 [BRIDGE] Logging in:", email)

    ThingSmartUser.sharedInstance().login(
      byEmail: countryCode,
      email: email,
      password: password,
      success: {
        print("✅ [BRIDGE] Login successful")
        let data: [String: Any] = [
          "uid": ThingSmartUser.sharedInstance().uid ?? "",
          "nickname": ThingSmartUser.sharedInstance().nickname ?? "",
          "email": ThingSmartUser.sharedInstance().email ?? ""
        ]
        resolver(data)
      },
      failure: { error in
        print("❌ [BRIDGE] Login failed:", error)
        rejecter("SEND_CODE_ERROR",
                  error?.localizedDescription ?? "Unknown error",
                  error)
      }
    )
  }

  // ---------------------------------------------------------------------------
  // MARK: - CREATE HOME
  // ---------------------------------------------------------------------------
  @objc func createHome(
      _ name: String,
      geoName: String,
      rooms: [String],
      latitude: Double,
      longitude: Double,
      resolver: @escaping RCTPromiseResolveBlock,
      rejecter: @escaping RCTPromiseRejectBlock
  ) {
    print("🏠 [BRIDGE] Creating home:", name)

    let manager = ThingSmartHomeManager()

    manager.addHome(
      withName: name,
      geoName: geoName,
      rooms: rooms,
      latitude: latitude,
      longitude: longitude
    ) { homeId in
      print("✅ [BRIDGE] Home created, id =", homeId)
      resolver(["homeId": homeId])
    } failure: { error in
      print("❌ [BRIDGE] Failed creating home:", error)
      rejecter("SEND_CODE_ERROR",
                error?.localizedDescription ?? "Unknown error",
                error)
    }
  }

  // ---------------------------------------------------------------------------
  // MARK: - GET HOME LIST
  // ---------------------------------------------------------------------------
  @objc func getHomeList(
      _ resolver: @escaping RCTPromiseResolveBlock,
      rejecter: @escaping RCTPromiseRejectBlock
  ) {
    print("📄 [BRIDGE] Fetching home list")

    let manager = ThingSmartHomeManager()
    manager.getHomeList { homes in
      guard let homes = homes else {
              print("📄 [BRIDGE] No homes found")
              resolver([])
              return
          }

          let mapped = homes.map { home in
              [
                  "homeId": home.homeId,
                  "name": home.name ?? ""
              ]
          }

          print("📄 [BRIDGE] Home list =", mapped)
          resolver(mapped)
      print("📄 [BRIDGE] Home list =", mapped)
      resolver(mapped)
    } failure: { error in
      print("❌ [BRIDGE] Failed to fetch home list:", error)
      rejecter("SEND_CODE_ERROR",
                error?.localizedDescription ?? "Unknown error",
                error)
    }
  }
}
