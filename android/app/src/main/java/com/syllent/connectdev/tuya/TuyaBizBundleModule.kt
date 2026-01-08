package com.syllent.connectdev.tuya

import android.util.Log
import com.facebook.react.bridge.*
import com.thingclips.smart.activator.plug.mesosphere.ThingDeviceActivatorManager
import com.thingclips.smart.activator.scan.qrcode.ScanManager

class TuyaBizBundleModule(private val reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "TuyaBizBundle"

    // guarda homeId só pra usar na hora de abrir
    private var currentHomeId: Long? = null

    @ReactMethod
    fun setHomeId(homeId: Double, promise: Promise) {
        currentHomeId = homeId.toLong()
        promise.resolve(true)
    }

    @ReactMethod
    fun openPairingUI(promise: Promise) {
        val activity = reactApplicationContext.currentActivity
        if (activity == null) {
            promise.reject("NO_ACTIVITY", "currentActivity is null")
            return
        }

        val homeId = currentHomeId
        if (homeId == null || homeId <= 0L) {
            promise.reject("NO_HOME_ID", "homeId not set or invalid")
            return
        }

        try {
            Log.e("TuyaBizBundle", "openPairingUI homeId=$homeId")

            // IMPORTANTÍSSIMO: alguns SDKs esperam setar o homeId em algum lugar antes de abrir
            // Se o seu ThingDeviceActivatorManager tiver método p/ setar homeId, use aqui.
            // Se não tiver, o manager pode pegar do "home selecionado" internamente.

            ThingDeviceActivatorManager.startDeviceActiveAction(activity)

            promise.resolve(true)
        } catch (t: Throwable) {
            Log.e("TuyaBizBundle", "openPairingUI failed", t)
            promise.reject("OPEN_PAIRING_UI_ERROR", t.message, t)
        }
    }

    @ReactMethod
    fun openQrScanUI(promise: Promise) {
        val activity = reactApplicationContext.currentActivity
        if (activity == null) {
            promise.reject("NO_ACTIVITY", "currentActivity is null")
            return
        }

        try {
            ScanManager.openScan(activity)
            promise.resolve(true)
        } catch (t: Throwable) {
            promise.reject("OPEN_QR_SCAN_UI_ERROR", t.message, t)
        }
    }
}
