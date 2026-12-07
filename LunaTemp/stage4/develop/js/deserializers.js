var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1188 = root || request.c( 'UnityEngine.JointSpring' )
  var i1189 = data
  i1188.spring = i1189[0]
  i1188.damper = i1189[1]
  i1188.targetPosition = i1189[2]
  return i1188
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1190 = root || request.c( 'UnityEngine.JointMotor' )
  var i1191 = data
  i1190.m_TargetVelocity = i1191[0]
  i1190.m_Force = i1191[1]
  i1190.m_FreeSpin = i1191[2]
  return i1190
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1192 = root || request.c( 'UnityEngine.JointLimits' )
  var i1193 = data
  i1192.m_Min = i1193[0]
  i1192.m_Max = i1193[1]
  i1192.m_Bounciness = i1193[2]
  i1192.m_BounceMinVelocity = i1193[3]
  i1192.m_ContactDistance = i1193[4]
  i1192.minBounce = i1193[5]
  i1192.maxBounce = i1193[6]
  return i1192
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1194 = root || request.c( 'UnityEngine.JointDrive' )
  var i1195 = data
  i1194.m_PositionSpring = i1195[0]
  i1194.m_PositionDamper = i1195[1]
  i1194.m_MaximumForce = i1195[2]
  i1194.m_UseAcceleration = i1195[3]
  return i1194
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1196 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1197 = data
  i1196.m_Spring = i1197[0]
  i1196.m_Damper = i1197[1]
  return i1196
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1198 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1199 = data
  i1198.m_Limit = i1199[0]
  i1198.m_Bounciness = i1199[1]
  i1198.m_ContactDistance = i1199[2]
  return i1198
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1200 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1201 = data
  i1200.m_ExtremumSlip = i1201[0]
  i1200.m_ExtremumValue = i1201[1]
  i1200.m_AsymptoteSlip = i1201[2]
  i1200.m_AsymptoteValue = i1201[3]
  i1200.m_Stiffness = i1201[4]
  return i1200
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1202 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1203 = data
  i1202.m_LowerAngle = i1203[0]
  i1202.m_UpperAngle = i1203[1]
  return i1202
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1204 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1205 = data
  i1204.m_MotorSpeed = i1205[0]
  i1204.m_MaximumMotorTorque = i1205[1]
  return i1204
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1206 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1207 = data
  i1206.m_DampingRatio = i1207[0]
  i1206.m_Frequency = i1207[1]
  i1206.m_Angle = i1207[2]
  return i1206
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1208 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1209 = data
  i1208.m_LowerTranslation = i1209[0]
  i1208.m_UpperTranslation = i1209[1]
  return i1208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1211 = data
  i1210.name = i1211[0]
  i1210.width = i1211[1]
  i1210.height = i1211[2]
  i1210.mipmapCount = i1211[3]
  i1210.anisoLevel = i1211[4]
  i1210.filterMode = i1211[5]
  i1210.hdr = !!i1211[6]
  i1210.format = i1211[7]
  i1210.wrapMode = i1211[8]
  i1210.alphaIsTransparency = !!i1211[9]
  i1210.alphaSource = i1211[10]
  i1210.graphicsFormat = i1211[11]
  i1210.sRGBTexture = !!i1211[12]
  i1210.desiredColorSpace = i1211[13]
  i1210.wrapU = i1211[14]
  i1210.wrapV = i1211[15]
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1212 = root || new pc.UnityMaterial()
  var i1213 = data
  i1212.name = i1213[0]
  request.r(i1213[1], i1213[2], 0, i1212, 'shader')
  i1212.renderQueue = i1213[3]
  i1212.enableInstancing = !!i1213[4]
  var i1215 = i1213[5]
  var i1214 = []
  for(var i = 0; i < i1215.length; i += 1) {
    i1214.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1215[i + 0]) );
  }
  i1212.floatParameters = i1214
  var i1217 = i1213[6]
  var i1216 = []
  for(var i = 0; i < i1217.length; i += 1) {
    i1216.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1217[i + 0]) );
  }
  i1212.colorParameters = i1216
  var i1219 = i1213[7]
  var i1218 = []
  for(var i = 0; i < i1219.length; i += 1) {
    i1218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1219[i + 0]) );
  }
  i1212.vectorParameters = i1218
  var i1221 = i1213[8]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1221[i + 0]) );
  }
  i1212.textureParameters = i1220
  var i1223 = i1213[9]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 1) {
    i1222.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1223[i + 0]) );
  }
  i1212.materialFlags = i1222
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1227 = data
  i1226.name = i1227[0]
  i1226.value = i1227[1]
  return i1226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1231 = data
  i1230.name = i1231[0]
  i1230.value = new pc.Color(i1231[1], i1231[2], i1231[3], i1231[4])
  return i1230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1235 = data
  i1234.name = i1235[0]
  i1234.value = new pc.Vec4( i1235[1], i1235[2], i1235[3], i1235[4] )
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1239 = data
  i1238.name = i1239[0]
  request.r(i1239[1], i1239[2], 0, i1238, 'value')
  return i1238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1243 = data
  i1242.name = i1243[0]
  i1242.enabled = !!i1243[1]
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1245 = data
  i1244.name = i1245[0]
  i1244.index = i1245[1]
  i1244.startup = !!i1245[2]
  return i1244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1247 = data
  i1246.aspect = i1247[0]
  i1246.orthographic = !!i1247[1]
  i1246.orthographicSize = i1247[2]
  i1246.backgroundColor = new pc.Color(i1247[3], i1247[4], i1247[5], i1247[6])
  i1246.nearClipPlane = i1247[7]
  i1246.farClipPlane = i1247[8]
  i1246.fieldOfView = i1247[9]
  i1246.depth = i1247[10]
  i1246.clearFlags = i1247[11]
  i1246.cullingMask = i1247[12]
  i1246.rect = i1247[13]
  request.r(i1247[14], i1247[15], 0, i1246, 'targetTexture')
  i1246.usePhysicalProperties = !!i1247[16]
  i1246.focalLength = i1247[17]
  i1246.sensorSize = new pc.Vec2( i1247[18], i1247[19] )
  i1246.lensShift = new pc.Vec2( i1247[20], i1247[21] )
  i1246.gateFit = i1247[22]
  i1246.commandBufferCount = i1247[23]
  i1246.cameraType = i1247[24]
  i1246.enabled = !!i1247[25]
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1249 = data
  i1248.name = i1249[0]
  i1248.tagId = i1249[1]
  i1248.enabled = !!i1249[2]
  i1248.isStatic = !!i1249[3]
  i1248.layer = i1249[4]
  return i1248
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1250 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1251 = data
  request.r(i1251[0], i1251[1], 0, i1250, 'm_FirstSelected')
  i1250.m_sendNavigationEvents = !!i1251[2]
  i1250.m_DragThreshold = i1251[3]
  return i1250
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1252 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1253 = data
  i1252.m_HorizontalAxis = i1253[0]
  i1252.m_VerticalAxis = i1253[1]
  i1252.m_SubmitButton = i1253[2]
  i1252.m_CancelButton = i1253[3]
  i1252.m_InputActionsPerSecond = i1253[4]
  i1252.m_RepeatDelay = i1253[5]
  i1252.m_ForceModuleActive = !!i1253[6]
  i1252.m_SendPointerHoverToParent = !!i1253[7]
  return i1252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1255 = data
  i1254.pivot = new pc.Vec2( i1255[0], i1255[1] )
  i1254.anchorMin = new pc.Vec2( i1255[2], i1255[3] )
  i1254.anchorMax = new pc.Vec2( i1255[4], i1255[5] )
  i1254.sizeDelta = new pc.Vec2( i1255[6], i1255[7] )
  i1254.anchoredPosition3D = new pc.Vec3( i1255[8], i1255[9], i1255[10] )
  i1254.rotation = new pc.Quat(i1255[11], i1255[12], i1255[13], i1255[14])
  i1254.scale = new pc.Vec3( i1255[15], i1255[16], i1255[17] )
  return i1254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1257 = data
  i1256.planeDistance = i1257[0]
  i1256.referencePixelsPerUnit = i1257[1]
  i1256.isFallbackOverlay = !!i1257[2]
  i1256.renderMode = i1257[3]
  i1256.renderOrder = i1257[4]
  i1256.sortingLayerName = i1257[5]
  i1256.sortingOrder = i1257[6]
  i1256.scaleFactor = i1257[7]
  request.r(i1257[8], i1257[9], 0, i1256, 'worldCamera')
  i1256.overrideSorting = !!i1257[10]
  i1256.pixelPerfect = !!i1257[11]
  i1256.targetDisplay = i1257[12]
  i1256.overridePixelPerfect = !!i1257[13]
  i1256.enabled = !!i1257[14]
  return i1256
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1258 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1259 = data
  i1258.m_UiScaleMode = i1259[0]
  i1258.m_ReferencePixelsPerUnit = i1259[1]
  i1258.m_ScaleFactor = i1259[2]
  i1258.m_ReferenceResolution = new pc.Vec2( i1259[3], i1259[4] )
  i1258.m_ScreenMatchMode = i1259[5]
  i1258.m_MatchWidthOrHeight = i1259[6]
  i1258.m_PhysicalUnit = i1259[7]
  i1258.m_FallbackScreenDPI = i1259[8]
  i1258.m_DefaultSpriteDPI = i1259[9]
  i1258.m_DynamicPixelsPerUnit = i1259[10]
  i1258.m_PresetInfoIsWorld = !!i1259[11]
  return i1258
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1260 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1261 = data
  i1260.m_IgnoreReversedGraphics = !!i1261[0]
  i1260.m_BlockingObjects = i1261[1]
  i1260.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1261[2] )
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1263 = data
  i1262.cullTransparentMesh = !!i1263[0]
  return i1262
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1264 = root || request.c( 'UnityEngine.UI.Image' )
  var i1265 = data
  request.r(i1265[0], i1265[1], 0, i1264, 'm_Sprite')
  i1264.m_Type = i1265[2]
  i1264.m_PreserveAspect = !!i1265[3]
  i1264.m_FillCenter = !!i1265[4]
  i1264.m_FillMethod = i1265[5]
  i1264.m_FillAmount = i1265[6]
  i1264.m_FillClockwise = !!i1265[7]
  i1264.m_FillOrigin = i1265[8]
  i1264.m_UseSpriteMesh = !!i1265[9]
  i1264.m_PixelsPerUnitMultiplier = i1265[10]
  request.r(i1265[11], i1265[12], 0, i1264, 'm_Material')
  i1264.m_Maskable = !!i1265[13]
  i1264.m_Color = new pc.Color(i1265[14], i1265[15], i1265[16], i1265[17])
  i1264.m_RaycastTarget = !!i1265[18]
  i1264.m_RaycastPadding = new pc.Vec4( i1265[19], i1265[20], i1265[21], i1265[22] )
  return i1264
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1266 = root || request.c( 'UnityEngine.UI.Text' )
  var i1267 = data
  i1266.m_FontData = request.d('UnityEngine.UI.FontData', i1267[0], i1266.m_FontData)
  i1266.m_Text = i1267[1]
  request.r(i1267[2], i1267[3], 0, i1266, 'm_Material')
  i1266.m_Maskable = !!i1267[4]
  i1266.m_Color = new pc.Color(i1267[5], i1267[6], i1267[7], i1267[8])
  i1266.m_RaycastTarget = !!i1267[9]
  i1266.m_RaycastPadding = new pc.Vec4( i1267[10], i1267[11], i1267[12], i1267[13] )
  return i1266
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1268 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'm_Font')
  i1268.m_FontSize = i1269[2]
  i1268.m_FontStyle = i1269[3]
  i1268.m_BestFit = !!i1269[4]
  i1268.m_MinSize = i1269[5]
  i1268.m_MaxSize = i1269[6]
  i1268.m_Alignment = i1269[7]
  i1268.m_AlignByGeometry = !!i1269[8]
  i1268.m_RichText = !!i1269[9]
  i1268.m_HorizontalOverflow = i1269[10]
  i1268.m_VerticalOverflow = i1269[11]
  i1268.m_LineSpacing = i1269[12]
  return i1268
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1270 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1271 = data
  request.r(i1271[0], i1271[1], 0, i1270, 'm_FillRect')
  request.r(i1271[2], i1271[3], 0, i1270, 'm_HandleRect')
  i1270.m_Direction = i1271[4]
  i1270.m_MinValue = i1271[5]
  i1270.m_MaxValue = i1271[6]
  i1270.m_WholeNumbers = !!i1271[7]
  i1270.m_Value = i1271[8]
  i1270.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1271[9], i1270.m_OnValueChanged)
  i1270.m_Navigation = request.d('UnityEngine.UI.Navigation', i1271[10], i1270.m_Navigation)
  i1270.m_Transition = i1271[11]
  i1270.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1271[12], i1270.m_Colors)
  i1270.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1271[13], i1270.m_SpriteState)
  i1270.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1271[14], i1270.m_AnimationTriggers)
  i1270.m_Interactable = !!i1271[15]
  request.r(i1271[16], i1271[17], 0, i1270, 'm_TargetGraphic')
  return i1270
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1272 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1273 = data
  i1272.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1273[0], i1272.m_PersistentCalls)
  return i1272
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1274 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1275 = data
  var i1277 = i1275[0]
  var i1276 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.add(request.d('UnityEngine.Events.PersistentCall', i1277[i + 0]));
  }
  i1274.m_Calls = i1276
  return i1274
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1280 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'm_Target')
  i1280.m_TargetAssemblyTypeName = i1281[2]
  i1280.m_MethodName = i1281[3]
  i1280.m_Mode = i1281[4]
  i1280.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1281[5], i1280.m_Arguments)
  i1280.m_CallState = i1281[6]
  return i1280
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1282 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1283 = data
  i1282.m_Mode = i1283[0]
  i1282.m_WrapAround = !!i1283[1]
  request.r(i1283[2], i1283[3], 0, i1282, 'm_SelectOnUp')
  request.r(i1283[4], i1283[5], 0, i1282, 'm_SelectOnDown')
  request.r(i1283[6], i1283[7], 0, i1282, 'm_SelectOnLeft')
  request.r(i1283[8], i1283[9], 0, i1282, 'm_SelectOnRight')
  return i1282
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1284 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1285 = data
  i1284.m_NormalColor = new pc.Color(i1285[0], i1285[1], i1285[2], i1285[3])
  i1284.m_HighlightedColor = new pc.Color(i1285[4], i1285[5], i1285[6], i1285[7])
  i1284.m_PressedColor = new pc.Color(i1285[8], i1285[9], i1285[10], i1285[11])
  i1284.m_SelectedColor = new pc.Color(i1285[12], i1285[13], i1285[14], i1285[15])
  i1284.m_DisabledColor = new pc.Color(i1285[16], i1285[17], i1285[18], i1285[19])
  i1284.m_ColorMultiplier = i1285[20]
  i1284.m_FadeDuration = i1285[21]
  return i1284
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1286 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1287 = data
  request.r(i1287[0], i1287[1], 0, i1286, 'm_HighlightedSprite')
  request.r(i1287[2], i1287[3], 0, i1286, 'm_PressedSprite')
  request.r(i1287[4], i1287[5], 0, i1286, 'm_SelectedSprite')
  request.r(i1287[6], i1287[7], 0, i1286, 'm_DisabledSprite')
  return i1286
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1288 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1289 = data
  i1288.m_NormalTrigger = i1289[0]
  i1288.m_HighlightedTrigger = i1289[1]
  i1288.m_PressedTrigger = i1289[2]
  i1288.m_SelectedTrigger = i1289[3]
  i1288.m_DisabledTrigger = i1289[4]
  return i1288
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1290 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1291 = data
  i1290.m_ShowMaskGraphic = !!i1291[0]
  return i1290
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1292 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1293 = data
  request.r(i1293[0], i1293[1], 0, i1292, 'skeletonDataAsset')
  request.r(i1293[2], i1293[3], 0, i1292, 'additiveMaterial')
  request.r(i1293[4], i1293[5], 0, i1292, 'multiplyMaterial')
  request.r(i1293[6], i1293[7], 0, i1292, 'screenMaterial')
  i1292.initialSkinName = i1293[8]
  i1292.initialFlipX = !!i1293[9]
  i1292.initialFlipY = !!i1293[10]
  i1292.startingAnimation = i1293[11]
  i1292.startingLoop = !!i1293[12]
  i1292.timeScale = i1293[13]
  i1292.freeze = !!i1293[14]
  i1292.layoutScaleMode = i1293[15]
  i1292.updateWhenInvisible = i1293[16]
  i1292.allowMultipleCanvasRenderers = !!i1293[17]
  var i1295 = i1293[18]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1295.length; i += 2) {
  request.r(i1295[i + 0], i1295[i + 1], 1, i1294, '')
  }
  i1292.canvasRenderers = i1294
  i1292.enableSeparatorSlots = !!i1293[19]
  i1292.updateSeparatorPartLocation = !!i1293[20]
  i1292.updateSeparatorPartScale = !!i1293[21]
  i1292.disableMeshAssignmentOnOverride = !!i1293[22]
  i1292.referenceSize = new pc.Vec2( i1293[23], i1293[24] )
  i1292.referenceScale = i1293[25]
  i1292.rectTransformSize = new pc.Vec2( i1293[26], i1293[27] )
  i1292.editReferenceRect = !!i1293[28]
  var i1297 = i1293[29]
  var i1296 = []
  for(var i = 0; i < i1297.length; i += 1) {
    i1296.push( i1297[i + 0] );
  }
  i1292.separatorSlotNames = i1296
  var i1299 = i1293[30]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1299.length; i += 2) {
  request.r(i1299[i + 0], i1299[i + 1], 1, i1298, '')
  }
  i1292.separatorParts = i1298
  i1292.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1293[31], i1292.meshGenerator)
  i1292.updateTiming = i1293[32]
  i1292.unscaledTime = !!i1293[33]
  request.r(i1293[34], i1293[35], 0, i1292, 'm_Material')
  i1292.m_Maskable = !!i1293[36]
  i1292.m_Color = new pc.Color(i1293[37], i1293[38], i1293[39], i1293[40])
  i1292.m_RaycastTarget = !!i1293[41]
  i1292.m_RaycastPadding = new pc.Vec4( i1293[42], i1293[43], i1293[44], i1293[45] )
  return i1292
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1306 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1307 = data
  i1306.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1307[0], i1306.settings)
  return i1306
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1308 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1309 = data
  i1308.useClipping = !!i1309[0]
  i1308.zSpacing = i1309[1]
  i1308.pmaVertexColors = !!i1309[2]
  i1308.tintBlack = !!i1309[3]
  i1308.canvasGroupTintBlack = !!i1309[4]
  i1308.calculateTangents = !!i1309[5]
  i1308.addNormals = !!i1309[6]
  i1308.immutableTriangles = !!i1309[7]
  return i1308
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i1310 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i1311 = data
  request.r(i1311[0], i1311[1], 0, i1310, 'm_Material')
  i1310.m_Maskable = !!i1311[2]
  i1310.m_Color = new pc.Color(i1311[3], i1311[4], i1311[5], i1311[6])
  i1310.m_RaycastTarget = !!i1311[7]
  i1310.m_RaycastPadding = new pc.Vec4( i1311[8], i1311[9], i1311[10], i1311[11] )
  return i1310
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1313 = data
  request.r(i1313[0], i1313[1], 0, i1312, 'm_Texture')
  i1312.m_UVRect = UnityEngine.Rect.MinMaxRect(i1313[2], i1313[3], i1313[4], i1313[5])
  request.r(i1313[6], i1313[7], 0, i1312, 'm_Material')
  i1312.m_Maskable = !!i1313[8]
  i1312.m_Color = new pc.Color(i1313[9], i1313[10], i1313[11], i1313[12])
  i1312.m_RaycastTarget = !!i1313[13]
  i1312.m_RaycastPadding = new pc.Vec4( i1313[14], i1313[15], i1313[16], i1313[17] )
  return i1312
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1314 = root || request.c( 'UnityEngine.UI.Button' )
  var i1315 = data
  i1314.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1315[0], i1314.m_OnClick)
  i1314.m_Navigation = request.d('UnityEngine.UI.Navigation', i1315[1], i1314.m_Navigation)
  i1314.m_Transition = i1315[2]
  i1314.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1315[3], i1314.m_Colors)
  i1314.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1315[4], i1314.m_SpriteState)
  i1314.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1315[5], i1314.m_AnimationTriggers)
  i1314.m_Interactable = !!i1315[6]
  request.r(i1315[7], i1315[8], 0, i1314, 'm_TargetGraphic')
  return i1314
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1316 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1317 = data
  i1316.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1317[0], i1316.m_PersistentCalls)
  return i1316
}

Deserializers["Level111Item"] = function (request, data, root) {
  var i1318 = root || request.c( 'Level111Item' )
  var i1319 = data
  request.r(i1319[0], i1319[1], 0, i1318, 'level')
  i1318.kind = i1319[2]
  request.r(i1319[3], i1319[4], 0, i1318, 'dragLayer')
  request.r(i1319[5], i1319[6], 0, i1318, 'icon')
  request.r(i1319[7], i1319[8], 0, i1318, 'dragSprite')
  i1318.pickupScale = i1319[9]
  return i1318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1321 = data
  request.r(i1321[0], i1321[1], 0, i1320, 'clip')
  request.r(i1321[2], i1321[3], 0, i1320, 'outputAudioMixerGroup')
  i1320.playOnAwake = !!i1321[4]
  i1320.loop = !!i1321[5]
  i1320.time = i1321[6]
  i1320.volume = i1321[7]
  i1320.pitch = i1321[8]
  i1320.enabled = !!i1321[9]
  return i1320
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1322 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1323 = data
  i1322.targetIsSelf = !!i1323[0]
  request.r(i1323[1], i1323[2], 0, i1322, 'targetGO')
  i1322.tweenTargetIsTargetGO = !!i1323[3]
  i1322.delay = i1323[4]
  i1322.duration = i1323[5]
  i1322.easeType = i1323[6]
  i1322.easeCurve = new pc.AnimationCurve( { keys_flow: i1323[7] } )
  i1322.loopType = i1323[8]
  i1322.loops = i1323[9]
  i1322.id = i1323[10]
  i1322.isRelative = !!i1323[11]
  i1322.isFrom = !!i1323[12]
  i1322.isIndependentUpdate = !!i1323[13]
  i1322.autoKill = !!i1323[14]
  i1322.autoGenerate = !!i1323[15]
  i1322.isActive = !!i1323[16]
  i1322.isValid = !!i1323[17]
  request.r(i1323[18], i1323[19], 0, i1322, 'target')
  i1322.animationType = i1323[20]
  i1322.targetType = i1323[21]
  i1322.forcedTargetType = i1323[22]
  i1322.autoPlay = !!i1323[23]
  i1322.useTargetAsV3 = !!i1323[24]
  i1322.endValueFloat = i1323[25]
  i1322.endValueV3 = new pc.Vec3( i1323[26], i1323[27], i1323[28] )
  i1322.endValueV2 = new pc.Vec2( i1323[29], i1323[30] )
  i1322.endValueColor = new pc.Color(i1323[31], i1323[32], i1323[33], i1323[34])
  i1322.endValueString = i1323[35]
  i1322.endValueRect = UnityEngine.Rect.MinMaxRect(i1323[36], i1323[37], i1323[38], i1323[39])
  request.r(i1323[40], i1323[41], 0, i1322, 'endValueTransform')
  i1322.optionalBool0 = !!i1323[42]
  i1322.optionalBool1 = !!i1323[43]
  i1322.optionalFloat0 = i1323[44]
  i1322.optionalInt0 = i1323[45]
  i1322.optionalRotationMode = i1323[46]
  i1322.optionalScrambleMode = i1323[47]
  i1322.optionalShakeRandomnessMode = i1323[48]
  i1322.optionalString = i1323[49]
  i1322.updateType = i1323[50]
  i1322.isSpeedBased = !!i1323[51]
  i1322.hasOnStart = !!i1323[52]
  i1322.hasOnPlay = !!i1323[53]
  i1322.hasOnUpdate = !!i1323[54]
  i1322.hasOnStepComplete = !!i1323[55]
  i1322.hasOnComplete = !!i1323[56]
  i1322.hasOnTweenCreated = !!i1323[57]
  i1322.hasOnRewind = !!i1323[58]
  i1322.onStart = request.d('UnityEngine.Events.UnityEvent', i1323[59], i1322.onStart)
  i1322.onPlay = request.d('UnityEngine.Events.UnityEvent', i1323[60], i1322.onPlay)
  i1322.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1323[61], i1322.onUpdate)
  i1322.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1323[62], i1322.onStepComplete)
  i1322.onComplete = request.d('UnityEngine.Events.UnityEvent', i1323[63], i1322.onComplete)
  i1322.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1323[64], i1322.onTweenCreated)
  i1322.onRewind = request.d('UnityEngine.Events.UnityEvent', i1323[65], i1322.onRewind)
  return i1322
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1324 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1325 = data
  i1324.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1325[0], i1324.m_PersistentCalls)
  return i1324
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1326 = root || request.c( 'LunaController' )
  var i1327 = data
  i1326.TimePlay = i1327[0]
  i1326.CountPlay = i1327[1]
  i1326.TryAgainLimit = i1327[2]
  i1326.BGColor = new pc.Color(i1327[3], i1327[4], i1327[5], i1327[6])
  i1326.GameBGColor = new pc.Color(i1327[7], i1327[8], i1327[9], i1327[10])
  i1326.LevelTextColor = new pc.Color(i1327[11], i1327[12], i1327[13], i1327[14])
  i1326.TitleTextColor = new pc.Color(i1327[15], i1327[16], i1327[17], i1327[18])
  i1326.SubBGColor = new pc.Color(i1327[19], i1327[20], i1327[21], i1327[22])
  request.r(i1327[23], i1327[24], 0, i1326, 'Logo')
  i1326.LogoScale = i1327[25]
  request.r(i1327[26], i1327[27], 0, i1326, 'tryAgain')
  var i1329 = i1327[28]
  var i1328 = []
  for(var i = 0; i < i1329.length; i += 2) {
  request.r(i1329[i + 0], i1329[i + 1], 2, i1328, '')
  }
  i1326.logoImages = i1328
  request.r(i1327[29], i1327[30], 0, i1326, 'time')
  request.r(i1327[31], i1327[32], 0, i1326, 'BGImage')
  request.r(i1327[33], i1327[34], 0, i1326, 'GameBGImage')
  request.r(i1327[35], i1327[36], 0, i1326, 'levelText')
  request.r(i1327[37], i1327[38], 0, i1326, 'titleText')
  request.r(i1327[39], i1327[40], 0, i1326, 'subBG')
  request.r(i1327[41], i1327[42], 0, i1326, 'endCard')
  var i1331 = i1327[43]
  var i1330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1331.length; i += 2) {
  request.r(i1331[i + 0], i1331[i + 1], 1, i1330, '')
  }
  i1326.CTA = i1330
  i1326.count = i1327[44]
  i1326.complete = !!i1327[45]
  return i1326
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1336 = root || request.c( 'LayoutController' )
  var i1337 = data
  request.r(i1337[0], i1337[1], 0, i1336, 'CTA')
  i1336.hide = !!i1337[2]
  return i1336
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1338 = root || request.c( 'AudioController' )
  var i1339 = data
  request.r(i1339[0], i1339[1], 0, i1338, 'BGM')
  request.r(i1339[2], i1339[3], 0, i1338, 'musicSource')
  request.r(i1339[4], i1339[5], 0, i1338, 'SFXPool')
  return i1338
}

Deserializers["GameController"] = function (request, data, root) {
  var i1340 = root || request.c( 'GameController' )
  var i1341 = data
  i1340.OnEnd = request.d('System.Action', i1341[0], i1340.OnEnd)
  i1340.OnComplete = request.d('System.Action', i1341[1], i1340.OnComplete)
  i1340.OnRetry = request.d('System.Action', i1341[2], i1340.OnRetry)
  var i1343 = i1341[3]
  var i1342 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i1343.length; i += 2) {
  request.r(i1343[i + 0], i1343[i + 1], 1, i1342, '')
  }
  i1340.skeletons = i1342
  request.r(i1341[4], i1341[5], 0, i1340, 'winScene')
  request.r(i1341[6], i1341[7], 0, i1340, 'failScene')
  request.r(i1341[8], i1341[9], 0, i1340, 'stepSound')
  i1340.complete = !!i1341[10]
  i1340.currentStep = i1341[11]
  i1340.maxStep = i1341[12]
  request.r(i1341[13], i1341[14], 0, i1340, 'normalStep')
  request.r(i1341[15], i1341[16], 0, i1340, 'lastStep')
  request.r(i1341[17], i1341[18], 0, i1340, 'currentStepText')
  request.r(i1341[19], i1341[20], 0, i1340, 'maxStepText')
  request.r(i1341[21], i1341[22], 0, i1340, 'slider')
  i1340.DelayComplete = i1341[23]
  i1340.hideSubtitles = !!i1341[24]
  i1340.subTime = i1341[25]
  i1340.startSub = i1341[26]
  var i1345 = i1341[27]
  var i1344 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.add(request.d('Sub', i1345[i + 0]));
  }
  i1340.subs = i1344
  request.r(i1341[28], i1341[29], 0, i1340, 'sub')
  request.r(i1341[30], i1341[31], 0, i1340, 'subText')
  return i1340
}

Deserializers["System.Action"] = function (request, data, root) {
  var i1346 = root || request.c( 'System.Action' )
  var i1347 = data
  return i1346
}

Deserializers["Sub"] = function (request, data, root) {
  var i1352 = root || request.c( 'Sub' )
  var i1353 = data
  request.r(i1353[0], i1353[1], 0, i1352, 'Item')
  i1352.Delay = i1353[2]
  i1352.SubText = i1353[3]
  return i1352
}

Deserializers["Level111Gameplay"] = function (request, data, root) {
  var i1354 = root || request.c( 'Level111Gameplay' )
  var i1355 = data
  request.r(i1355[0], i1355[1], 0, i1354, 'game')
  request.r(i1355[2], i1355[3], 0, i1354, 'girl')
  request.r(i1355[4], i1355[5], 0, i1354, 'man')
  request.r(i1355[6], i1355[7], 0, i1354, 'visitor')
  request.r(i1355[8], i1355[9], 0, i1354, 'scent')
  request.r(i1355[10], i1355[11], 0, i1354, 'odorImage')
  request.r(i1355[12], i1355[13], 0, i1354, 'target')
  request.r(i1355[14], i1355[15], 0, i1354, 'windowTarget')
  request.r(i1355[16], i1355[17], 0, i1354, 'legTarget')
  request.r(i1355[18], i1355[19], 0, i1354, 'rope')
  request.r(i1355[20], i1355[21], 0, i1354, 'closetOpen')
  request.r(i1355[22], i1355[23], 0, i1354, 'curtainOpen')
  request.r(i1355[24], i1355[25], 0, i1354, 'closedWindow')
  request.r(i1355[26], i1355[27], 0, i1354, 'flower')
  request.r(i1355[28], i1355[29], 0, i1354, 'scissors')
  request.r(i1355[30], i1355[31], 0, i1354, 'tutorialHand')
  var i1357 = i1355[32]
  var i1356 = []
  for(var i = 0; i < i1357.length; i += 2) {
  request.r(i1357[i + 0], i1357[i + 1], 2, i1356, '')
  }
  i1354.items = i1356
  request.r(i1355[33], i1355[34], 0, i1354, 'pickupSound')
  request.r(i1355[35], i1355[36], 0, i1354, 'boyReactionSound')
  request.r(i1355[37], i1355[38], 0, i1354, 'boyVomitSound')
  request.r(i1355[39], i1355[40], 0, i1354, 'boyWinSound')
  var i1359 = i1355[41]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Level111Gameplay+ItemSound', i1359[i + 0]) );
  }
  i1354.itemSounds = i1358
  request.r(i1355[42], i1355[43], 0, i1354, 'curtainSound')
  request.r(i1355[44], i1355[45], 0, i1354, 'ropeCutSound')
  request.r(i1355[46], i1355[47], 0, i1354, 'visitorPanicSound')
  request.r(i1355[48], i1355[49], 0, i1354, 'smokePopSound')
  return i1354
}

Deserializers["Level111Gameplay+ItemSound"] = function (request, data, root) {
  var i1364 = root || request.c( 'Level111Gameplay+ItemSound' )
  var i1365 = data
  i1364.item = i1365[0]
  request.r(i1365[1], i1365[2], 0, i1364, 'clip')
  i1364.delay = i1365[3]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1367 = data
  i1366.ambientIntensity = i1367[0]
  i1366.reflectionIntensity = i1367[1]
  i1366.ambientMode = i1367[2]
  i1366.ambientLight = new pc.Color(i1367[3], i1367[4], i1367[5], i1367[6])
  i1366.ambientSkyColor = new pc.Color(i1367[7], i1367[8], i1367[9], i1367[10])
  i1366.ambientGroundColor = new pc.Color(i1367[11], i1367[12], i1367[13], i1367[14])
  i1366.ambientEquatorColor = new pc.Color(i1367[15], i1367[16], i1367[17], i1367[18])
  i1366.fogColor = new pc.Color(i1367[19], i1367[20], i1367[21], i1367[22])
  i1366.fogEndDistance = i1367[23]
  i1366.fogStartDistance = i1367[24]
  i1366.fogDensity = i1367[25]
  i1366.fog = !!i1367[26]
  request.r(i1367[27], i1367[28], 0, i1366, 'skybox')
  i1366.fogMode = i1367[29]
  var i1369 = i1367[30]
  var i1368 = []
  for(var i = 0; i < i1369.length; i += 1) {
    i1368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1369[i + 0]) );
  }
  i1366.lightmaps = i1368
  i1366.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1367[31], i1366.lightProbes)
  i1366.lightmapsMode = i1367[32]
  i1366.mixedBakeMode = i1367[33]
  i1366.environmentLightingMode = i1367[34]
  i1366.ambientProbe = new pc.SphericalHarmonicsL2(i1367[35])
  request.r(i1367[36], i1367[37], 0, i1366, 'customReflection')
  request.r(i1367[38], i1367[39], 0, i1366, 'defaultReflection')
  i1366.defaultReflectionMode = i1367[40]
  i1366.defaultReflectionResolution = i1367[41]
  i1366.sunLightObjectId = i1367[42]
  i1366.pixelLightCount = i1367[43]
  i1366.defaultReflectionHDR = !!i1367[44]
  i1366.hasLightDataAsset = !!i1367[45]
  i1366.hasManualGenerate = !!i1367[46]
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1373 = data
  request.r(i1373[0], i1373[1], 0, i1372, 'lightmapColor')
  request.r(i1373[2], i1373[3], 0, i1372, 'lightmapDirection')
  request.r(i1373[4], i1373[5], 0, i1372, 'shadowMask')
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1374 = root || new UnityEngine.LightProbes()
  var i1375 = data
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1383 = data
  var i1385 = i1383[0]
  var i1384 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1385[i + 0]));
  }
  i1382.ShaderCompilationErrors = i1384
  i1382.name = i1383[1]
  i1382.guid = i1383[2]
  var i1387 = i1383[3]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( i1387[i + 0] );
  }
  i1382.shaderDefinedKeywords = i1386
  var i1389 = i1383[4]
  var i1388 = []
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1389[i + 0]) );
  }
  i1382.passes = i1388
  var i1391 = i1383[5]
  var i1390 = []
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1391[i + 0]) );
  }
  i1382.usePasses = i1390
  var i1393 = i1383[6]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1393[i + 0]) );
  }
  i1382.defaultParameterValues = i1392
  request.r(i1383[7], i1383[8], 0, i1382, 'unityFallbackShader')
  i1382.readDepth = !!i1383[9]
  i1382.hasDepthOnlyPass = !!i1383[10]
  i1382.isCreatedByShaderGraph = !!i1383[11]
  i1382.disableBatching = !!i1383[12]
  i1382.compiled = !!i1383[13]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1397 = data
  i1396.shaderName = i1397[0]
  i1396.errorMessage = i1397[1]
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1400 = root || new pc.UnityShaderPass()
  var i1401 = data
  i1400.id = i1401[0]
  i1400.subShaderIndex = i1401[1]
  i1400.name = i1401[2]
  i1400.passType = i1401[3]
  i1400.grabPassTextureName = i1401[4]
  i1400.usePass = !!i1401[5]
  i1400.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[6], i1400.zTest)
  i1400.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[7], i1400.zWrite)
  i1400.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[8], i1400.culling)
  i1400.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1401[9], i1400.blending)
  i1400.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1401[10], i1400.alphaBlending)
  i1400.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[11], i1400.colorWriteMask)
  i1400.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[12], i1400.offsetUnits)
  i1400.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[13], i1400.offsetFactor)
  i1400.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[14], i1400.stencilRef)
  i1400.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[15], i1400.stencilReadMask)
  i1400.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1401[16], i1400.stencilWriteMask)
  i1400.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1401[17], i1400.stencilOp)
  i1400.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1401[18], i1400.stencilOpFront)
  i1400.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1401[19], i1400.stencilOpBack)
  var i1403 = i1401[20]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 1) {
    i1402.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1403[i + 0]) );
  }
  i1400.tags = i1402
  var i1405 = i1401[21]
  var i1404 = []
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.push( i1405[i + 0] );
  }
  i1400.passDefinedKeywords = i1404
  var i1407 = i1401[22]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1407[i + 0]) );
  }
  i1400.passDefinedKeywordGroups = i1406
  var i1409 = i1401[23]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1409[i + 0]) );
  }
  i1400.variants = i1408
  var i1411 = i1401[24]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1411[i + 0]) );
  }
  i1400.excludedVariants = i1410
  i1400.hasDepthReader = !!i1401[25]
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1413 = data
  i1412.val = i1413[0]
  i1412.name = i1413[1]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1415 = data
  i1414.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1415[0], i1414.src)
  i1414.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1415[1], i1414.dst)
  i1414.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1415[2], i1414.op)
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1417 = data
  i1416.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1417[0], i1416.pass)
  i1416.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1417[1], i1416.fail)
  i1416.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1417[2], i1416.zFail)
  i1416.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1417[3], i1416.comp)
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1421 = data
  i1420.name = i1421[0]
  i1420.value = i1421[1]
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1425 = data
  var i1427 = i1425[0]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( i1427[i + 0] );
  }
  i1424.keywords = i1426
  i1424.hasDiscard = !!i1425[1]
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1431 = data
  i1430.passId = i1431[0]
  i1430.subShaderIndex = i1431[1]
  var i1433 = i1431[2]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( i1433[i + 0] );
  }
  i1430.keywords = i1432
  i1430.vertexProgram = i1431[3]
  i1430.fragmentProgram = i1431[4]
  i1430.exportedForWebGl2 = !!i1431[5]
  i1430.readDepth = !!i1431[6]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1437 = data
  request.r(i1437[0], i1437[1], 0, i1436, 'shader')
  i1436.pass = i1437[2]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1441 = data
  i1440.name = i1441[0]
  i1440.type = i1441[1]
  i1440.value = new pc.Vec4( i1441[2], i1441[3], i1441[4], i1441[5] )
  i1440.textureValue = i1441[6]
  i1440.shaderPropertyFlag = i1441[7]
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1443 = data
  i1442.name = i1443[0]
  request.r(i1443[1], i1443[2], 0, i1442, 'texture')
  i1442.aabb = i1443[3]
  i1442.vertices = i1443[4]
  i1442.triangles = i1443[5]
  i1442.textureRect = UnityEngine.Rect.MinMaxRect(i1443[6], i1443[7], i1443[8], i1443[9])
  i1442.packedRect = UnityEngine.Rect.MinMaxRect(i1443[10], i1443[11], i1443[12], i1443[13])
  i1442.border = new pc.Vec4( i1443[14], i1443[15], i1443[16], i1443[17] )
  i1442.transparency = i1443[18]
  i1442.bounds = i1443[19]
  i1442.pixelsPerUnit = i1443[20]
  i1442.textureWidth = i1443[21]
  i1442.textureHeight = i1443[22]
  i1442.nativeSize = new pc.Vec2( i1443[23], i1443[24] )
  i1442.pivot = new pc.Vec2( i1443[25], i1443[26] )
  i1442.textureRectOffset = new pc.Vec2( i1443[27], i1443[28] )
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1445 = data
  i1444.name = i1445[0]
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1447 = data
  i1446.name = i1447[0]
  i1446.ascent = i1447[1]
  i1446.originalLineHeight = i1447[2]
  i1446.fontSize = i1447[3]
  var i1449 = i1447[4]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1449[i + 0]) );
  }
  i1446.characterInfo = i1448
  request.r(i1447[5], i1447[6], 0, i1446, 'texture')
  i1446.originalFontSize = i1447[7]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1453 = data
  i1452.index = i1453[0]
  i1452.advance = i1453[1]
  i1452.bearing = i1453[2]
  i1452.glyphWidth = i1453[3]
  i1452.glyphHeight = i1453[4]
  i1452.minX = i1453[5]
  i1452.maxX = i1453[6]
  i1452.minY = i1453[7]
  i1452.maxY = i1453[8]
  i1452.uvBottomLeftX = i1453[9]
  i1452.uvBottomLeftY = i1453[10]
  i1452.uvBottomRightX = i1453[11]
  i1452.uvBottomRightY = i1453[12]
  i1452.uvTopLeftX = i1453[13]
  i1452.uvTopLeftY = i1453[14]
  i1452.uvTopRightX = i1453[15]
  i1452.uvTopRightY = i1453[16]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1455 = data
  i1454.name = i1455[0]
  i1454.bytes64 = i1455[1]
  i1454.data = i1455[2]
  return i1454
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1456 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1457 = data
  var i1459 = i1457[0]
  var i1458 = []
  for(var i = 0; i < i1459.length; i += 2) {
  request.r(i1459[i + 0], i1459[i + 1], 2, i1458, '')
  }
  i1456.atlasAssets = i1458
  i1456.scale = i1457[1]
  request.r(i1457[2], i1457[3], 0, i1456, 'skeletonJSON')
  i1456.isUpgradingBlendModeMaterials = !!i1457[4]
  i1456.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1457[5], i1456.blendModeMaterials)
  var i1461 = i1457[6]
  var i1460 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1461.length; i += 2) {
  request.r(i1461[i + 0], i1461[i + 1], 1, i1460, '')
  }
  i1456.skeletonDataModifiers = i1460
  var i1463 = i1457[7]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( i1463[i + 0] );
  }
  i1456.fromAnimation = i1462
  var i1465 = i1457[8]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( i1465[i + 0] );
  }
  i1456.toAnimation = i1464
  i1456.duration = i1457[9]
  i1456.defaultMix = i1457[10]
  request.r(i1457[11], i1457[12], 0, i1456, 'controller')
  return i1456
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1468 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1469 = data
  i1468.applyAdditiveMaterial = !!i1469[0]
  var i1471 = i1469[1]
  var i1470 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1471.length; i += 1) {
    i1470.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1471[i + 0]));
  }
  i1468.additiveMaterials = i1470
  var i1473 = i1469[2]
  var i1472 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1473[i + 0]));
  }
  i1468.multiplyMaterials = i1472
  var i1475 = i1469[3]
  var i1474 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1475.length; i += 1) {
    i1474.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1475[i + 0]));
  }
  i1468.screenMaterials = i1474
  i1468.requiresBlendModeMaterials = !!i1469[4]
  return i1468
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1478 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1479 = data
  i1478.pageName = i1479[0]
  request.r(i1479[1], i1479[2], 0, i1478, 'material')
  return i1478
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1482 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1483 = data
  request.r(i1483[0], i1483[1], 0, i1482, 'atlasFile')
  var i1485 = i1483[2]
  var i1484 = []
  for(var i = 0; i < i1485.length; i += 2) {
  request.r(i1485[i + 0], i1485[i + 1], 2, i1484, '')
  }
  i1482.materials = i1484
  i1482.textureLoadingMode = i1483[3]
  request.r(i1483[4], i1483[5], 0, i1482, 'onDemandTextureLoader')
  return i1482
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1488 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1489 = data
  i1488.useSafeMode = !!i1489[0]
  i1488.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1489[1], i1488.safeModeOptions)
  i1488.timeScale = i1489[2]
  i1488.unscaledTimeScale = i1489[3]
  i1488.useSmoothDeltaTime = !!i1489[4]
  i1488.maxSmoothUnscaledTime = i1489[5]
  i1488.rewindCallbackMode = i1489[6]
  i1488.showUnityEditorReport = !!i1489[7]
  i1488.logBehaviour = i1489[8]
  i1488.drawGizmos = !!i1489[9]
  i1488.defaultRecyclable = !!i1489[10]
  i1488.defaultAutoPlay = i1489[11]
  i1488.defaultUpdateType = i1489[12]
  i1488.defaultTimeScaleIndependent = !!i1489[13]
  i1488.defaultEaseType = i1489[14]
  i1488.defaultEaseOvershootOrAmplitude = i1489[15]
  i1488.defaultEasePeriod = i1489[16]
  i1488.defaultAutoKill = !!i1489[17]
  i1488.defaultLoopType = i1489[18]
  i1488.debugMode = !!i1489[19]
  i1488.debugStoreTargetId = !!i1489[20]
  i1488.showPreviewPanel = !!i1489[21]
  i1488.storeSettingsLocation = i1489[22]
  i1488.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1489[23], i1488.modules)
  i1488.createASMDEF = !!i1489[24]
  i1488.showPlayingTweens = !!i1489[25]
  i1488.showPausedTweens = !!i1489[26]
  return i1488
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1490 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1491 = data
  i1490.logBehaviour = i1491[0]
  i1490.nestedTweenFailureBehaviour = i1491[1]
  return i1490
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1492 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1493 = data
  i1492.showPanel = !!i1493[0]
  i1492.audioEnabled = !!i1493[1]
  i1492.physicsEnabled = !!i1493[2]
  i1492.physics2DEnabled = !!i1493[3]
  i1492.spriteEnabled = !!i1493[4]
  i1492.uiEnabled = !!i1493[5]
  i1492.textMeshProEnabled = !!i1493[6]
  i1492.tk2DEnabled = !!i1493[7]
  i1492.deAudioEnabled = !!i1493[8]
  i1492.deUnityExtendedEnabled = !!i1493[9]
  i1492.epoOutlineEnabled = !!i1493[10]
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1495 = data
  var i1497 = i1495[0]
  var i1496 = []
  for(var i = 0; i < i1497.length; i += 1) {
    i1496.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1497[i + 0]) );
  }
  i1494.files = i1496
  i1494.componentToPrefabIds = i1495[1]
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1501 = data
  i1500.path = i1501[0]
  request.r(i1501[1], i1501[2], 0, i1500, 'unityObject')
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1503 = data
  var i1505 = i1503[0]
  var i1504 = []
  for(var i = 0; i < i1505.length; i += 1) {
    i1504.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1505[i + 0]) );
  }
  i1502.scriptsExecutionOrder = i1504
  var i1507 = i1503[1]
  var i1506 = []
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1507[i + 0]) );
  }
  i1502.sortingLayers = i1506
  var i1509 = i1503[2]
  var i1508 = []
  for(var i = 0; i < i1509.length; i += 1) {
    i1508.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1509[i + 0]) );
  }
  i1502.cullingLayers = i1508
  i1502.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1503[3], i1502.timeSettings)
  i1502.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1503[4], i1502.physicsSettings)
  i1502.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1503[5], i1502.physics2DSettings)
  i1502.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1503[6], i1502.qualitySettings)
  i1502.enableRealtimeShadows = !!i1503[7]
  i1502.enableAutoInstancing = !!i1503[8]
  i1502.enableStaticBatching = !!i1503[9]
  i1502.enableDynamicBatching = !!i1503[10]
  i1502.usePreservativeDynamicBatching = !!i1503[11]
  i1502.lightmapEncodingQuality = i1503[12]
  i1502.desiredColorSpace = i1503[13]
  var i1511 = i1503[14]
  var i1510 = []
  for(var i = 0; i < i1511.length; i += 1) {
    i1510.push( i1511[i + 0] );
  }
  i1502.allTags = i1510
  return i1502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1515 = data
  i1514.name = i1515[0]
  i1514.value = i1515[1]
  return i1514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1519 = data
  i1518.id = i1519[0]
  i1518.name = i1519[1]
  i1518.value = i1519[2]
  return i1518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1523 = data
  i1522.id = i1523[0]
  i1522.name = i1523[1]
  return i1522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1524 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1525 = data
  i1524.fixedDeltaTime = i1525[0]
  i1524.maximumDeltaTime = i1525[1]
  i1524.timeScale = i1525[2]
  i1524.maximumParticleTimestep = i1525[3]
  return i1524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1527 = data
  i1526.gravity = new pc.Vec3( i1527[0], i1527[1], i1527[2] )
  i1526.defaultSolverIterations = i1527[3]
  i1526.bounceThreshold = i1527[4]
  i1526.autoSyncTransforms = !!i1527[5]
  i1526.autoSimulation = !!i1527[6]
  var i1529 = i1527[7]
  var i1528 = []
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1529[i + 0]) );
  }
  i1526.collisionMatrix = i1528
  return i1526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1533 = data
  i1532.enabled = !!i1533[0]
  i1532.layerId = i1533[1]
  i1532.otherLayerId = i1533[2]
  return i1532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1534 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1535 = data
  request.r(i1535[0], i1535[1], 0, i1534, 'material')
  i1534.gravity = new pc.Vec2( i1535[2], i1535[3] )
  i1534.positionIterations = i1535[4]
  i1534.velocityIterations = i1535[5]
  i1534.velocityThreshold = i1535[6]
  i1534.maxLinearCorrection = i1535[7]
  i1534.maxAngularCorrection = i1535[8]
  i1534.maxTranslationSpeed = i1535[9]
  i1534.maxRotationSpeed = i1535[10]
  i1534.baumgarteScale = i1535[11]
  i1534.baumgarteTOIScale = i1535[12]
  i1534.timeToSleep = i1535[13]
  i1534.linearSleepTolerance = i1535[14]
  i1534.angularSleepTolerance = i1535[15]
  i1534.defaultContactOffset = i1535[16]
  i1534.autoSimulation = !!i1535[17]
  i1534.queriesHitTriggers = !!i1535[18]
  i1534.queriesStartInColliders = !!i1535[19]
  i1534.callbacksOnDisable = !!i1535[20]
  i1534.reuseCollisionCallbacks = !!i1535[21]
  i1534.autoSyncTransforms = !!i1535[22]
  var i1537 = i1535[23]
  var i1536 = []
  for(var i = 0; i < i1537.length; i += 1) {
    i1536.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1537[i + 0]) );
  }
  i1534.collisionMatrix = i1536
  return i1534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1541 = data
  i1540.enabled = !!i1541[0]
  i1540.layerId = i1541[1]
  i1540.otherLayerId = i1541[2]
  return i1540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1543 = data
  var i1545 = i1543[0]
  var i1544 = []
  for(var i = 0; i < i1545.length; i += 1) {
    i1544.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1545[i + 0]) );
  }
  i1542.qualityLevels = i1544
  var i1547 = i1543[1]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 1) {
    i1546.push( i1547[i + 0] );
  }
  i1542.names = i1546
  i1542.shadows = i1543[2]
  i1542.anisotropicFiltering = i1543[3]
  i1542.antiAliasing = i1543[4]
  i1542.lodBias = i1543[5]
  i1542.shadowCascades = i1543[6]
  i1542.shadowDistance = i1543[7]
  i1542.shadowmaskMode = i1543[8]
  i1542.shadowProjection = i1543[9]
  i1542.shadowResolution = i1543[10]
  i1542.softParticles = !!i1543[11]
  i1542.softVegetation = !!i1543[12]
  i1542.activeColorSpace = i1543[13]
  i1542.desiredColorSpace = i1543[14]
  i1542.masterTextureLimit = i1543[15]
  i1542.maxQueuedFrames = i1543[16]
  i1542.particleRaycastBudget = i1543[17]
  i1542.pixelLightCount = i1543[18]
  i1542.realtimeReflectionProbes = !!i1543[19]
  i1542.shadowCascade2Split = i1543[20]
  i1542.shadowCascade4Split = new pc.Vec3( i1543[21], i1543[22], i1543[23] )
  i1542.streamingMipmapsActive = !!i1543[24]
  i1542.vSyncCount = i1543[25]
  i1542.asyncUploadBufferSize = i1543[26]
  i1542.asyncUploadTimeSlice = i1543[27]
  i1542.billboardsFaceCameraPosition = !!i1543[28]
  i1542.shadowNearPlaneOffset = i1543[29]
  i1542.streamingMipmapsMemoryBudget = i1543[30]
  i1542.maximumLODLevel = i1543[31]
  i1542.streamingMipmapsAddAllCameras = !!i1543[32]
  i1542.streamingMipmapsMaxLevelReduction = i1543[33]
  i1542.streamingMipmapsRenderersPerFrame = i1543[34]
  i1542.resolutionScalingFixedDPIFactor = i1543[35]
  i1542.streamingMipmapsMaxFileIORequests = i1543[36]
  i1542.currentQualityLevel = i1543[37]
  return i1542
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1550 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1551 = data
  request.r(i1551[0], i1551[1], 0, i1550, 'm_ObjectArgument')
  i1550.m_ObjectArgumentAssemblyTypeName = i1551[2]
  i1550.m_IntArgument = i1551[3]
  i1550.m_FloatArgument = i1551[4]
  i1550.m_StringArgument = i1551[5]
  i1550.m_BoolArgument = !!i1551[6]
  return i1550
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"39":[40],"41":[40],"42":[40],"43":[40],"44":[40],"45":[40],"46":[47],"48":[2],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[2],"71":[72],"73":[74],"75":[74],"8":[7],"76":[18],"77":[78],"79":[7],"21":[11,7],"80":[72],"18":[11,7],"81":[82,72],"83":[72,84],"85":[72],"86":[50],"87":[57],"88":[78],"89":[90],"91":[92],"93":[2],"94":[95],"96":[7],"97":[11,7],"98":[72],"99":[11,7],"100":[7],"101":[7],"102":[72,7],"103":[7,11],"104":[105],"106":[105],"107":[105],"108":[7],"109":[7],"10":[8],"12":[11,7],"110":[7],"9":[8],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"17":[7],"118":[7],"22":[11,7],"119":[7],"120":[7],"121":[7],"16":[7],"13":[11,7],"122":[7],"123":[5],"124":[5],"6":[5],"125":[5],"126":[2],"127":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Button","UnityEngine.MonoBehaviour","Level111Item","Level111Gameplay","UnityEngine.AudioSource","UnityEngine.AudioClip","DG.Tweening.DOTweenAnimation","LunaController","LayoutController","UnityEngine.GameObject","AudioController","UnityEngine.Transform","GameController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/01/2026 08:40:36";

Deserializers.lunaDaysRunning = "1.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BEQ_V42_NgocNDL";

Deserializers.lunaAppID = "39964";

Deserializers.projectId = "5b44dfd2230fe054ca8da1b65d37e310";

Deserializers.packagesInfo = "com.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1881";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4380";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.BMTP_Luna";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "69d40444-dfd5-4fc2-9b54-f8563cc941ce";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

