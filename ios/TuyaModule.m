//
//  TuyaModule.m
//  syllentapp
//
//  Created by Maison Melotti on 11/12/25.
//


#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(TuyaModule, NSObject)

RCT_EXTERN_METHOD(
  sendVerifyCode:(NSString *)userName
  region:(NSString *)region
  countryCode:(NSString *)countryCode
  resolver:(RCTPromiseResolveBlock)resolver
  rejecter:(RCTPromiseRejectBlock)rejecter
)

RCT_EXTERN_METHOD(
  registerByEmail:(NSString *)countryCode
  email:(NSString *)email
  password:(NSString *)password
  code:(NSString *)code
  resolver:(RCTPromiseResolveBlock)resolver
  rejecter:(RCTPromiseRejectBlock)rejecter
)

RCT_EXTERN_METHOD(
  login:(NSString *)countryCode
  email:(NSString *)email
  password:(NSString *)password
  resolver:(RCTPromiseResolveBlock)resolver
  rejecter:(RCTPromiseRejectBlock)rejecter
)

RCT_EXTERN_METHOD(
  createHome:(NSString *)name
  geoName:(NSString *)geoName
  rooms:(NSArray *)rooms
  latitude:(double)latitude
  longitude:(double)longitude
  resolver:(RCTPromiseResolveBlock)resolver
  rejecter:(RCTPromiseRejectBlock)rejecter
)

RCT_EXTERN_METHOD(
  getHomeList:(RCTPromiseResolveBlock)resolver
  rejecter:(RCTPromiseRejectBlock)rejecter
)

@end
