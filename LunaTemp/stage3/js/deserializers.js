var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1176 = root || request.c( 'UnityEngine.JointSpring' )
  var i1177 = data
  i1176.spring = i1177[0]
  i1176.damper = i1177[1]
  i1176.targetPosition = i1177[2]
  return i1176
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1178 = root || request.c( 'UnityEngine.JointMotor' )
  var i1179 = data
  i1178.m_TargetVelocity = i1179[0]
  i1178.m_Force = i1179[1]
  i1178.m_FreeSpin = i1179[2]
  return i1178
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1180 = root || request.c( 'UnityEngine.JointLimits' )
  var i1181 = data
  i1180.m_Min = i1181[0]
  i1180.m_Max = i1181[1]
  i1180.m_Bounciness = i1181[2]
  i1180.m_BounceMinVelocity = i1181[3]
  i1180.m_ContactDistance = i1181[4]
  i1180.minBounce = i1181[5]
  i1180.maxBounce = i1181[6]
  return i1180
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1182 = root || request.c( 'UnityEngine.JointDrive' )
  var i1183 = data
  i1182.m_PositionSpring = i1183[0]
  i1182.m_PositionDamper = i1183[1]
  i1182.m_MaximumForce = i1183[2]
  i1182.m_UseAcceleration = i1183[3]
  return i1182
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1184 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1185 = data
  i1184.m_Spring = i1185[0]
  i1184.m_Damper = i1185[1]
  return i1184
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1186 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1187 = data
  i1186.m_Limit = i1187[0]
  i1186.m_Bounciness = i1187[1]
  i1186.m_ContactDistance = i1187[2]
  return i1186
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1188 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1189 = data
  i1188.m_ExtremumSlip = i1189[0]
  i1188.m_ExtremumValue = i1189[1]
  i1188.m_AsymptoteSlip = i1189[2]
  i1188.m_AsymptoteValue = i1189[3]
  i1188.m_Stiffness = i1189[4]
  return i1188
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1190 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1191 = data
  i1190.m_LowerAngle = i1191[0]
  i1190.m_UpperAngle = i1191[1]
  return i1190
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1192 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1193 = data
  i1192.m_MotorSpeed = i1193[0]
  i1192.m_MaximumMotorTorque = i1193[1]
  return i1192
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1194 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1195 = data
  i1194.m_DampingRatio = i1195[0]
  i1194.m_Frequency = i1195[1]
  i1194.m_Angle = i1195[2]
  return i1194
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1196 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1197 = data
  i1196.m_LowerTranslation = i1197[0]
  i1196.m_UpperTranslation = i1197[1]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1199 = data
  i1198.name = i1199[0]
  i1198.width = i1199[1]
  i1198.height = i1199[2]
  i1198.mipmapCount = i1199[3]
  i1198.anisoLevel = i1199[4]
  i1198.filterMode = i1199[5]
  i1198.hdr = !!i1199[6]
  i1198.format = i1199[7]
  i1198.wrapMode = i1199[8]
  i1198.alphaIsTransparency = !!i1199[9]
  i1198.alphaSource = i1199[10]
  i1198.graphicsFormat = i1199[11]
  i1198.sRGBTexture = !!i1199[12]
  i1198.desiredColorSpace = i1199[13]
  i1198.wrapU = i1199[14]
  i1198.wrapV = i1199[15]
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1200 = root || new pc.UnityMaterial()
  var i1201 = data
  i1200.name = i1201[0]
  request.r(i1201[1], i1201[2], 0, i1200, 'shader')
  i1200.renderQueue = i1201[3]
  i1200.enableInstancing = !!i1201[4]
  var i1203 = i1201[5]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1203[i + 0]) );
  }
  i1200.floatParameters = i1202
  var i1205 = i1201[6]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1205[i + 0]) );
  }
  i1200.colorParameters = i1204
  var i1207 = i1201[7]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1207[i + 0]) );
  }
  i1200.vectorParameters = i1206
  var i1209 = i1201[8]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1209[i + 0]) );
  }
  i1200.textureParameters = i1208
  var i1211 = i1201[9]
  var i1210 = []
  for(var i = 0; i < i1211.length; i += 1) {
    i1210.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1211[i + 0]) );
  }
  i1200.materialFlags = i1210
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1215 = data
  i1214.name = i1215[0]
  i1214.value = i1215[1]
  return i1214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1219 = data
  i1218.name = i1219[0]
  i1218.value = new pc.Color(i1219[1], i1219[2], i1219[3], i1219[4])
  return i1218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1223 = data
  i1222.name = i1223[0]
  i1222.value = new pc.Vec4( i1223[1], i1223[2], i1223[3], i1223[4] )
  return i1222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1227 = data
  i1226.name = i1227[0]
  request.r(i1227[1], i1227[2], 0, i1226, 'value')
  return i1226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1231 = data
  i1230.name = i1231[0]
  i1230.enabled = !!i1231[1]
  return i1230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1233 = data
  i1232.name = i1233[0]
  i1232.index = i1233[1]
  i1232.startup = !!i1233[2]
  return i1232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1235 = data
  i1234.aspect = i1235[0]
  i1234.orthographic = !!i1235[1]
  i1234.orthographicSize = i1235[2]
  i1234.backgroundColor = new pc.Color(i1235[3], i1235[4], i1235[5], i1235[6])
  i1234.nearClipPlane = i1235[7]
  i1234.farClipPlane = i1235[8]
  i1234.fieldOfView = i1235[9]
  i1234.depth = i1235[10]
  i1234.clearFlags = i1235[11]
  i1234.cullingMask = i1235[12]
  i1234.rect = i1235[13]
  request.r(i1235[14], i1235[15], 0, i1234, 'targetTexture')
  i1234.usePhysicalProperties = !!i1235[16]
  i1234.focalLength = i1235[17]
  i1234.sensorSize = new pc.Vec2( i1235[18], i1235[19] )
  i1234.lensShift = new pc.Vec2( i1235[20], i1235[21] )
  i1234.gateFit = i1235[22]
  i1234.commandBufferCount = i1235[23]
  i1234.cameraType = i1235[24]
  i1234.enabled = !!i1235[25]
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1237 = data
  i1236.name = i1237[0]
  i1236.tagId = i1237[1]
  i1236.enabled = !!i1237[2]
  i1236.isStatic = !!i1237[3]
  i1236.layer = i1237[4]
  return i1236
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1238 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1239 = data
  request.r(i1239[0], i1239[1], 0, i1238, 'm_FirstSelected')
  i1238.m_sendNavigationEvents = !!i1239[2]
  i1238.m_DragThreshold = i1239[3]
  return i1238
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1241 = data
  i1240.m_HorizontalAxis = i1241[0]
  i1240.m_VerticalAxis = i1241[1]
  i1240.m_SubmitButton = i1241[2]
  i1240.m_CancelButton = i1241[3]
  i1240.m_InputActionsPerSecond = i1241[4]
  i1240.m_RepeatDelay = i1241[5]
  i1240.m_ForceModuleActive = !!i1241[6]
  i1240.m_SendPointerHoverToParent = !!i1241[7]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1243 = data
  i1242.pivot = new pc.Vec2( i1243[0], i1243[1] )
  i1242.anchorMin = new pc.Vec2( i1243[2], i1243[3] )
  i1242.anchorMax = new pc.Vec2( i1243[4], i1243[5] )
  i1242.sizeDelta = new pc.Vec2( i1243[6], i1243[7] )
  i1242.anchoredPosition3D = new pc.Vec3( i1243[8], i1243[9], i1243[10] )
  i1242.rotation = new pc.Quat(i1243[11], i1243[12], i1243[13], i1243[14])
  i1242.scale = new pc.Vec3( i1243[15], i1243[16], i1243[17] )
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1245 = data
  i1244.planeDistance = i1245[0]
  i1244.referencePixelsPerUnit = i1245[1]
  i1244.isFallbackOverlay = !!i1245[2]
  i1244.renderMode = i1245[3]
  i1244.renderOrder = i1245[4]
  i1244.sortingLayerName = i1245[5]
  i1244.sortingOrder = i1245[6]
  i1244.scaleFactor = i1245[7]
  request.r(i1245[8], i1245[9], 0, i1244, 'worldCamera')
  i1244.overrideSorting = !!i1245[10]
  i1244.pixelPerfect = !!i1245[11]
  i1244.targetDisplay = i1245[12]
  i1244.overridePixelPerfect = !!i1245[13]
  i1244.enabled = !!i1245[14]
  return i1244
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1247 = data
  i1246.m_UiScaleMode = i1247[0]
  i1246.m_ReferencePixelsPerUnit = i1247[1]
  i1246.m_ScaleFactor = i1247[2]
  i1246.m_ReferenceResolution = new pc.Vec2( i1247[3], i1247[4] )
  i1246.m_ScreenMatchMode = i1247[5]
  i1246.m_MatchWidthOrHeight = i1247[6]
  i1246.m_PhysicalUnit = i1247[7]
  i1246.m_FallbackScreenDPI = i1247[8]
  i1246.m_DefaultSpriteDPI = i1247[9]
  i1246.m_DynamicPixelsPerUnit = i1247[10]
  i1246.m_PresetInfoIsWorld = !!i1247[11]
  return i1246
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1248 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1249 = data
  i1248.m_IgnoreReversedGraphics = !!i1249[0]
  i1248.m_BlockingObjects = i1249[1]
  i1248.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1249[2] )
  return i1248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1251 = data
  i1250.cullTransparentMesh = !!i1251[0]
  return i1250
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1252 = root || request.c( 'UnityEngine.UI.Image' )
  var i1253 = data
  request.r(i1253[0], i1253[1], 0, i1252, 'm_Sprite')
  i1252.m_Type = i1253[2]
  i1252.m_PreserveAspect = !!i1253[3]
  i1252.m_FillCenter = !!i1253[4]
  i1252.m_FillMethod = i1253[5]
  i1252.m_FillAmount = i1253[6]
  i1252.m_FillClockwise = !!i1253[7]
  i1252.m_FillOrigin = i1253[8]
  i1252.m_UseSpriteMesh = !!i1253[9]
  i1252.m_PixelsPerUnitMultiplier = i1253[10]
  request.r(i1253[11], i1253[12], 0, i1252, 'm_Material')
  i1252.m_Maskable = !!i1253[13]
  i1252.m_Color = new pc.Color(i1253[14], i1253[15], i1253[16], i1253[17])
  i1252.m_RaycastTarget = !!i1253[18]
  i1252.m_RaycastPadding = new pc.Vec4( i1253[19], i1253[20], i1253[21], i1253[22] )
  return i1252
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.UI.Text' )
  var i1255 = data
  i1254.m_FontData = request.d('UnityEngine.UI.FontData', i1255[0], i1254.m_FontData)
  i1254.m_Text = i1255[1]
  request.r(i1255[2], i1255[3], 0, i1254, 'm_Material')
  i1254.m_Maskable = !!i1255[4]
  i1254.m_Color = new pc.Color(i1255[5], i1255[6], i1255[7], i1255[8])
  i1254.m_RaycastTarget = !!i1255[9]
  i1254.m_RaycastPadding = new pc.Vec4( i1255[10], i1255[11], i1255[12], i1255[13] )
  return i1254
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1256 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1257 = data
  request.r(i1257[0], i1257[1], 0, i1256, 'm_Font')
  i1256.m_FontSize = i1257[2]
  i1256.m_FontStyle = i1257[3]
  i1256.m_BestFit = !!i1257[4]
  i1256.m_MinSize = i1257[5]
  i1256.m_MaxSize = i1257[6]
  i1256.m_Alignment = i1257[7]
  i1256.m_AlignByGeometry = !!i1257[8]
  i1256.m_RichText = !!i1257[9]
  i1256.m_HorizontalOverflow = i1257[10]
  i1256.m_VerticalOverflow = i1257[11]
  i1256.m_LineSpacing = i1257[12]
  return i1256
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1258 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1259 = data
  request.r(i1259[0], i1259[1], 0, i1258, 'm_FillRect')
  request.r(i1259[2], i1259[3], 0, i1258, 'm_HandleRect')
  i1258.m_Direction = i1259[4]
  i1258.m_MinValue = i1259[5]
  i1258.m_MaxValue = i1259[6]
  i1258.m_WholeNumbers = !!i1259[7]
  i1258.m_Value = i1259[8]
  i1258.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1259[9], i1258.m_OnValueChanged)
  i1258.m_Navigation = request.d('UnityEngine.UI.Navigation', i1259[10], i1258.m_Navigation)
  i1258.m_Transition = i1259[11]
  i1258.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1259[12], i1258.m_Colors)
  i1258.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1259[13], i1258.m_SpriteState)
  i1258.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1259[14], i1258.m_AnimationTriggers)
  i1258.m_Interactable = !!i1259[15]
  request.r(i1259[16], i1259[17], 0, i1258, 'm_TargetGraphic')
  return i1258
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1260 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1261 = data
  i1260.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1261[0], i1260.m_PersistentCalls)
  return i1260
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1262 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1263 = data
  var i1265 = i1263[0]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.add(request.d('UnityEngine.Events.PersistentCall', i1265[i + 0]));
  }
  i1262.m_Calls = i1264
  return i1262
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1268 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1269 = data
  request.r(i1269[0], i1269[1], 0, i1268, 'm_Target')
  i1268.m_TargetAssemblyTypeName = i1269[2]
  i1268.m_MethodName = i1269[3]
  i1268.m_Mode = i1269[4]
  i1268.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1269[5], i1268.m_Arguments)
  i1268.m_CallState = i1269[6]
  return i1268
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1270 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1271 = data
  i1270.m_Mode = i1271[0]
  i1270.m_WrapAround = !!i1271[1]
  request.r(i1271[2], i1271[3], 0, i1270, 'm_SelectOnUp')
  request.r(i1271[4], i1271[5], 0, i1270, 'm_SelectOnDown')
  request.r(i1271[6], i1271[7], 0, i1270, 'm_SelectOnLeft')
  request.r(i1271[8], i1271[9], 0, i1270, 'm_SelectOnRight')
  return i1270
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1272 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1273 = data
  i1272.m_NormalColor = new pc.Color(i1273[0], i1273[1], i1273[2], i1273[3])
  i1272.m_HighlightedColor = new pc.Color(i1273[4], i1273[5], i1273[6], i1273[7])
  i1272.m_PressedColor = new pc.Color(i1273[8], i1273[9], i1273[10], i1273[11])
  i1272.m_SelectedColor = new pc.Color(i1273[12], i1273[13], i1273[14], i1273[15])
  i1272.m_DisabledColor = new pc.Color(i1273[16], i1273[17], i1273[18], i1273[19])
  i1272.m_ColorMultiplier = i1273[20]
  i1272.m_FadeDuration = i1273[21]
  return i1272
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1274 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1275 = data
  request.r(i1275[0], i1275[1], 0, i1274, 'm_HighlightedSprite')
  request.r(i1275[2], i1275[3], 0, i1274, 'm_PressedSprite')
  request.r(i1275[4], i1275[5], 0, i1274, 'm_SelectedSprite')
  request.r(i1275[6], i1275[7], 0, i1274, 'm_DisabledSprite')
  return i1274
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1276 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1277 = data
  i1276.m_NormalTrigger = i1277[0]
  i1276.m_HighlightedTrigger = i1277[1]
  i1276.m_PressedTrigger = i1277[2]
  i1276.m_SelectedTrigger = i1277[3]
  i1276.m_DisabledTrigger = i1277[4]
  return i1276
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1278 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1279 = data
  i1278.m_ShowMaskGraphic = !!i1279[0]
  return i1278
}

Deserializers["TeaGameController"] = function (request, data, root) {
  var i1280 = root || request.c( 'TeaGameController' )
  var i1281 = data
  var i1283 = i1281[0]
  var i1282 = new (System.Collections.Generic.List$1(Bridge.ns('TeaGameController+TeaBeat')))
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.add(request.d('TeaGameController+TeaBeat', i1283[i + 0]));
  }
  i1280.Beats = i1282
  request.r(i1281[1], i1281[2], 0, i1280, 'Tea')
  request.r(i1281[3], i1281[4], 0, i1280, 'Krit')
  request.r(i1281[5], i1281[6], 0, i1280, 'Pakorn')
  request.r(i1281[7], i1281[8], 0, i1280, 'Fight')
  i1280.Drink = i1281[9]
  i1280.Recover = i1281[10]
  i1280.Angry = i1281[11]
  i1280.Chase = i1281[12]
  i1280.FightShowTime = i1281[13]
  request.r(i1281[14], i1281[15], 0, i1280, 'AngrySfx')
  request.r(i1281[16], i1281[17], 0, i1280, 'HitSfx')
  request.r(i1281[18], i1281[19], 0, i1280, 'SlapSfx')
  request.r(i1281[20], i1281[21], 0, i1280, 'LevelRoot')
  request.r(i1281[22], i1281[23], 0, i1280, 'DragLayer')
  var i1285 = i1281[24]
  var i1284 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i1285.length; i += 1) {
    i1284.add(request.d('DriveStep', i1285[i + 0]));
  }
  i1280.Steps = i1284
  i1280.ReturnTime = i1281[25]
  i1280.BaseSkin = i1281[26]
  i1280.StrictOrder = !!i1281[27]
  request.r(i1281[28], i1281[29], 0, i1280, 'CurrentStepText')
  request.r(i1281[30], i1281[31], 0, i1280, 'MaxStepText')
  request.r(i1281[32], i1281[33], 0, i1280, 'Slider')
  i1280.FillSliderByProgress = !!i1281[34]
  request.r(i1281[35], i1281[36], 0, i1280, 'WinFrame')
  request.r(i1281[37], i1281[38], 0, i1280, 'FailFrame')
  i1280.WinDelay = i1281[39]
  i1280.FailDelay = i1281[40]
  request.r(i1281[41], i1281[42], 0, i1280, 'HintButton')
  request.r(i1281[43], i1281[44], 0, i1280, 'HintCountText')
  i1280.HintCount = i1281[45]
  request.r(i1281[46], i1281[47], 0, i1280, 'Hand')
  i1280.TutorialStepIndex = i1281[48]
  i1280.DragCountTime = i1281[49]
  i1280.IdleHintDelay = i1281[50]
  request.r(i1281[51], i1281[52], 0, i1280, 'DefaultPickupSfx')
  i1280.ComicBlockTime = i1281[53]
  i1280.ComicChatDelays = i1281[54]
  i1280.ComicBgFade = i1281[55]
  i1280.ComicChatPop = i1281[56]
  i1280.ComicEndDelay = i1281[57]
  i1280.WinNoComicTime = i1281[58]
  return i1280
}

Deserializers["TeaGameController+TeaBeat"] = function (request, data, root) {
  var i1288 = root || request.c( 'TeaGameController+TeaBeat' )
  var i1289 = data
  i1288.SipAt = i1289[0]
  i1288.TeaAt = i1289[1]
  i1288.RecoverAt = i1289[2]
  i1288.WinAt = i1289[3]
  return i1288
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i1292 = root || request.c( 'DriveStep' )
  var i1293 = data
  i1292.Name = i1293[0]
  i1292.IsTap = !!i1293[1]
  request.r(i1293[2], i1293[3], 0, i1292, 'Drag')
  request.r(i1293[4], i1293[5], 0, i1292, 'Target')
  i1292.LockTime = i1293[6]
  var i1295 = i1293[7]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1295.length; i += 2) {
  request.r(i1295[i + 0], i1295[i + 1], 1, i1294, '')
  }
  i1292.ShowWhileDragging = i1294
  var i1297 = i1293[8]
  var i1296 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1297.length; i += 2) {
  request.r(i1297[i + 0], i1297[i + 1], 1, i1296, '')
  }
  i1292.HideWhileDragging = i1296
  request.r(i1293[9], i1293[10], 0, i1292, 'PickupSkeleton')
  i1292.PickupAnim = i1293[11]
  i1292.RestoreAnim = i1293[12]
  i1292.PickupSkin = i1293[13]
  i1292.RestoreSkin = i1293[14]
  var i1299 = i1293[15]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.add(request.d('DriveToggle', i1299[i + 0]));
  }
  i1292.Toggles = i1298
  var i1301 = i1293[16]
  var i1300 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.add(request.d('DriveAnim', i1301[i + 0]));
  }
  i1292.Anims = i1300
  var i1303 = i1293[17]
  var i1302 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.add(request.d('DriveSkinPart', i1303[i + 0]));
  }
  i1292.SkinParts = i1302
  var i1305 = i1293[18]
  var i1304 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.add(request.d('DriveFade', i1305[i + 0]));
  }
  i1292.Fades = i1304
  var i1307 = i1293[19]
  var i1306 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.add(request.d('DriveMove', i1307[i + 0]));
  }
  i1292.Moves = i1306
  var i1309 = i1293[20]
  var i1308 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.add(request.d('DriveScale', i1309[i + 0]));
  }
  i1292.Scales = i1308
  var i1311 = i1293[21]
  var i1310 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.add(request.d('DriveSfx', i1311[i + 0]));
  }
  i1292.Sfx = i1310
  return i1292
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i1316 = root || request.c( 'DriveToggle' )
  var i1317 = data
  request.r(i1317[0], i1317[1], 0, i1316, 'Target')
  i1316.On = !!i1317[2]
  i1316.Delay = i1317[3]
  return i1316
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i1320 = root || request.c( 'DriveAnim' )
  var i1321 = data
  request.r(i1321[0], i1321[1], 0, i1320, 'Skeleton')
  i1320.Delay = i1321[2]
  i1320.Anim = i1321[3]
  i1320.Time = i1321[4]
  i1320.Then = i1321[5]
  i1320.ThenTime = i1321[6]
  i1320.Next = i1321[7]
  i1320.Once = !!i1321[8]
  return i1320
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i1324 = root || request.c( 'DriveSkinPart' )
  var i1325 = data
  request.r(i1325[0], i1325[1], 0, i1324, 'Skeleton')
  i1324.Part = i1325[2]
  i1324.Wear = !!i1325[3]
  i1324.Delay = i1325[4]
  return i1324
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i1328 = root || request.c( 'DriveFade' )
  var i1329 = data
  request.r(i1329[0], i1329[1], 0, i1328, 'Target')
  i1328.Delay = i1329[2]
  i1328.Duration = i1329[3]
  i1328.To = i1329[4]
  return i1328
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i1332 = root || request.c( 'DriveMove' )
  var i1333 = data
  request.r(i1333[0], i1333[1], 0, i1332, 'Target')
  i1332.Delay = i1333[2]
  i1332.To = new pc.Vec2( i1333[3], i1333[4] )
  i1332.Duration = i1333[5]
  i1332.Ease = i1333[6]
  return i1332
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i1336 = root || request.c( 'DriveScale' )
  var i1337 = data
  request.r(i1337[0], i1337[1], 0, i1336, 'Target')
  i1336.Delay = i1337[2]
  i1336.To = new pc.Vec3( i1337[3], i1337[4], i1337[5] )
  i1336.Duration = i1337[6]
  i1336.Ease = i1337[7]
  return i1336
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i1340 = root || request.c( 'DriveSfx' )
  var i1341 = data
  request.r(i1341[0], i1341[1], 0, i1340, 'Clip')
  i1340.Delay = i1341[2]
  return i1340
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1342 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1343 = data
  request.r(i1343[0], i1343[1], 0, i1342, 'skeletonDataAsset')
  request.r(i1343[2], i1343[3], 0, i1342, 'additiveMaterial')
  request.r(i1343[4], i1343[5], 0, i1342, 'multiplyMaterial')
  request.r(i1343[6], i1343[7], 0, i1342, 'screenMaterial')
  i1342.forceAdditiveMaterial = !!i1343[8]
  i1342.initialSkinName = i1343[9]
  i1342.initialFlipX = !!i1343[10]
  i1342.initialFlipY = !!i1343[11]
  i1342.startingAnimation = i1343[12]
  i1342.startingLoop = !!i1343[13]
  i1342.timeScale = i1343[14]
  i1342.freeze = !!i1343[15]
  i1342.layoutScaleMode = i1343[16]
  i1342.updateWhenInvisible = i1343[17]
  i1342.allowMultipleCanvasRenderers = !!i1343[18]
  var i1345 = i1343[19]
  var i1344 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1345.length; i += 2) {
  request.r(i1345[i + 0], i1345[i + 1], 1, i1344, '')
  }
  i1342.canvasRenderers = i1344
  i1342.enableSeparatorSlots = !!i1343[20]
  i1342.updateSeparatorPartLocation = !!i1343[21]
  i1342.updateSeparatorPartScale = !!i1343[22]
  i1342.disableMeshAssignmentOnOverride = !!i1343[23]
  i1342.m_SkeletonColor = new pc.Color(i1343[24], i1343[25], i1343[26], i1343[27])
  i1342.referenceSize = new pc.Vec2( i1343[28], i1343[29] )
  i1342.pivotOffset = new pc.Vec2( i1343[30], i1343[31] )
  i1342.referenceScale = i1343[32]
  i1342.layoutScale = i1343[33]
  i1342.rectTransformSize = new pc.Vec2( i1343[34], i1343[35] )
  i1342.editReferenceRect = !!i1343[36]
  var i1347 = i1343[37]
  var i1346 = []
  for(var i = 0; i < i1347.length; i += 1) {
    i1346.push( i1347[i + 0] );
  }
  i1342.separatorSlotNames = i1346
  var i1349 = i1343[38]
  var i1348 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1349.length; i += 2) {
  request.r(i1349[i + 0], i1349[i + 1], 1, i1348, '')
  }
  i1342.separatorParts = i1348
  i1342.physicsPositionInheritanceFactor = new pc.Vec2( i1343[39], i1343[40] )
  i1342.physicsRotationInheritanceFactor = i1343[41]
  request.r(i1343[42], i1343[43], 0, i1342, 'physicsMovementRelativeTo')
  i1342.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1343[44], i1342.meshGenerator)
  i1342.updateTiming = i1343[45]
  i1342.unscaledTime = !!i1343[46]
  request.r(i1343[47], i1343[48], 0, i1342, 'm_Material')
  i1342.m_Maskable = !!i1343[49]
  i1342.m_Color = new pc.Color(i1343[50], i1343[51], i1343[52], i1343[53])
  i1342.m_RaycastTarget = !!i1343[54]
  i1342.m_RaycastPadding = new pc.Vec4( i1343[55], i1343[56], i1343[57], i1343[58] )
  return i1342
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1356 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1357 = data
  i1356.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1357[0], i1356.settings)
  return i1356
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1358 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1359 = data
  i1358.useClipping = !!i1359[0]
  i1358.zSpacing = i1359[1]
  i1358.tintBlack = !!i1359[2]
  i1358.canvasGroupCompatible = !!i1359[3]
  i1358.pmaVertexColors = !!i1359[4]
  i1358.addNormals = !!i1359[5]
  i1358.calculateTangents = !!i1359[6]
  i1358.immutableTriangles = !!i1359[7]
  return i1358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1361 = data
  i1360.m_Alpha = i1361[0]
  i1360.m_Interactable = !!i1361[1]
  i1360.m_BlocksRaycasts = !!i1361[2]
  i1360.m_IgnoreParentGroups = !!i1361[3]
  i1360.enabled = !!i1361[4]
  return i1360
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1362 = root || request.c( 'UnityEngine.UI.Button' )
  var i1363 = data
  i1362.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1363[0], i1362.m_OnClick)
  i1362.m_Navigation = request.d('UnityEngine.UI.Navigation', i1363[1], i1362.m_Navigation)
  i1362.m_Transition = i1363[2]
  i1362.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1363[3], i1362.m_Colors)
  i1362.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1363[4], i1362.m_SpriteState)
  i1362.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1363[5], i1362.m_AnimationTriggers)
  i1362.m_Interactable = !!i1363[6]
  request.r(i1363[7], i1363[8], 0, i1362, 'm_TargetGraphic')
  return i1362
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1364 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1365 = data
  i1364.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1365[0], i1364.m_PersistentCalls)
  return i1364
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1366 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1367 = data
  i1366.targetIsSelf = !!i1367[0]
  request.r(i1367[1], i1367[2], 0, i1366, 'targetGO')
  i1366.tweenTargetIsTargetGO = !!i1367[3]
  i1366.delay = i1367[4]
  i1366.duration = i1367[5]
  i1366.easeType = i1367[6]
  i1366.easeCurve = new pc.AnimationCurve( { keys_flow: i1367[7] } )
  i1366.loopType = i1367[8]
  i1366.loops = i1367[9]
  i1366.id = i1367[10]
  i1366.isRelative = !!i1367[11]
  i1366.isFrom = !!i1367[12]
  i1366.isIndependentUpdate = !!i1367[13]
  i1366.autoKill = !!i1367[14]
  i1366.autoGenerate = !!i1367[15]
  i1366.isActive = !!i1367[16]
  i1366.isValid = !!i1367[17]
  request.r(i1367[18], i1367[19], 0, i1366, 'target')
  i1366.animationType = i1367[20]
  i1366.targetType = i1367[21]
  i1366.forcedTargetType = i1367[22]
  i1366.autoPlay = !!i1367[23]
  i1366.useTargetAsV3 = !!i1367[24]
  i1366.endValueFloat = i1367[25]
  i1366.endValueV3 = new pc.Vec3( i1367[26], i1367[27], i1367[28] )
  i1366.endValueV2 = new pc.Vec2( i1367[29], i1367[30] )
  i1366.endValueColor = new pc.Color(i1367[31], i1367[32], i1367[33], i1367[34])
  i1366.endValueString = i1367[35]
  i1366.endValueRect = UnityEngine.Rect.MinMaxRect(i1367[36], i1367[37], i1367[38], i1367[39])
  request.r(i1367[40], i1367[41], 0, i1366, 'endValueTransform')
  i1366.optionalBool0 = !!i1367[42]
  i1366.optionalBool1 = !!i1367[43]
  i1366.optionalFloat0 = i1367[44]
  i1366.optionalInt0 = i1367[45]
  i1366.optionalRotationMode = i1367[46]
  i1366.optionalScrambleMode = i1367[47]
  i1366.optionalShakeRandomnessMode = i1367[48]
  i1366.optionalString = i1367[49]
  i1366.updateType = i1367[50]
  i1366.isSpeedBased = !!i1367[51]
  i1366.hasOnStart = !!i1367[52]
  i1366.hasOnPlay = !!i1367[53]
  i1366.hasOnUpdate = !!i1367[54]
  i1366.hasOnStepComplete = !!i1367[55]
  i1366.hasOnComplete = !!i1367[56]
  i1366.hasOnTweenCreated = !!i1367[57]
  i1366.hasOnRewind = !!i1367[58]
  i1366.onStart = request.d('UnityEngine.Events.UnityEvent', i1367[59], i1366.onStart)
  i1366.onPlay = request.d('UnityEngine.Events.UnityEvent', i1367[60], i1366.onPlay)
  i1366.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1367[61], i1366.onUpdate)
  i1366.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1367[62], i1366.onStepComplete)
  i1366.onComplete = request.d('UnityEngine.Events.UnityEvent', i1367[63], i1366.onComplete)
  i1366.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1367[64], i1366.onTweenCreated)
  i1366.onRewind = request.d('UnityEngine.Events.UnityEvent', i1367[65], i1366.onRewind)
  return i1366
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1368 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1369 = data
  i1368.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1369[0], i1368.m_PersistentCalls)
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1371 = data
  request.r(i1371[0], i1371[1], 0, i1370, 'clip')
  request.r(i1371[2], i1371[3], 0, i1370, 'outputAudioMixerGroup')
  i1370.playOnAwake = !!i1371[4]
  i1370.loop = !!i1371[5]
  i1370.time = i1371[6]
  i1370.volume = i1371[7]
  i1370.pitch = i1371[8]
  i1370.enabled = !!i1371[9]
  return i1370
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1372 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1373 = data
  request.r(i1373[0], i1373[1], 0, i1372, 'm_ObjectArgument')
  i1372.m_ObjectArgumentAssemblyTypeName = i1373[2]
  i1372.m_IntArgument = i1373[3]
  i1372.m_FloatArgument = i1373[4]
  i1372.m_StringArgument = i1373[5]
  i1372.m_BoolArgument = !!i1373[6]
  return i1372
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1374 = root || request.c( 'LayoutController' )
  var i1375 = data
  request.r(i1375[0], i1375[1], 0, i1374, 'CTA')
  i1374.hide = !!i1375[2]
  return i1374
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1376 = root || request.c( 'AudioController' )
  var i1377 = data
  request.r(i1377[0], i1377[1], 0, i1376, 'BGM')
  request.r(i1377[2], i1377[3], 0, i1376, 'musicSource')
  request.r(i1377[4], i1377[5], 0, i1376, 'SFXPool')
  return i1376
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1378 = root || request.c( 'LunaController' )
  var i1379 = data
  i1378.TimePlay = i1379[0]
  i1378.CountPlay = i1379[1]
  i1378.DragCountTime = i1379[2]
  i1378.AppLovin = !!i1379[3]
  i1378.IdleHintDelay = i1379[4]
  i1378.BGColor = new pc.Color(i1379[5], i1379[6], i1379[7], i1379[8])
  i1378.GameBGColor = new pc.Color(i1379[9], i1379[10], i1379[11], i1379[12])
  i1378.LevelTextColor = new pc.Color(i1379[13], i1379[14], i1379[15], i1379[16])
  i1378.TitleTextColor = new pc.Color(i1379[17], i1379[18], i1379[19], i1379[20])
  i1378.SubBGColor = new pc.Color(i1379[21], i1379[22], i1379[23], i1379[24])
  request.r(i1379[25], i1379[26], 0, i1378, 'time')
  request.r(i1379[27], i1379[28], 0, i1378, 'BGImage')
  request.r(i1379[29], i1379[30], 0, i1378, 'GameBGImage')
  request.r(i1379[31], i1379[32], 0, i1378, 'levelText')
  request.r(i1379[33], i1379[34], 0, i1378, 'titleText')
  request.r(i1379[35], i1379[36], 0, i1378, 'subBG')
  request.r(i1379[37], i1379[38], 0, i1378, 'endCard')
  var i1381 = i1379[39]
  var i1380 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1381.length; i += 2) {
  request.r(i1381[i + 0], i1381[i + 1], 1, i1380, '')
  }
  i1378.CTA = i1380
  i1378.count = i1379[40]
  return i1378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1385 = data
  i1384.ambientIntensity = i1385[0]
  i1384.reflectionIntensity = i1385[1]
  i1384.ambientMode = i1385[2]
  i1384.ambientLight = new pc.Color(i1385[3], i1385[4], i1385[5], i1385[6])
  i1384.ambientSkyColor = new pc.Color(i1385[7], i1385[8], i1385[9], i1385[10])
  i1384.ambientGroundColor = new pc.Color(i1385[11], i1385[12], i1385[13], i1385[14])
  i1384.ambientEquatorColor = new pc.Color(i1385[15], i1385[16], i1385[17], i1385[18])
  i1384.fogColor = new pc.Color(i1385[19], i1385[20], i1385[21], i1385[22])
  i1384.fogEndDistance = i1385[23]
  i1384.fogStartDistance = i1385[24]
  i1384.fogDensity = i1385[25]
  i1384.fog = !!i1385[26]
  request.r(i1385[27], i1385[28], 0, i1384, 'skybox')
  i1384.fogMode = i1385[29]
  var i1387 = i1385[30]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1387[i + 0]) );
  }
  i1384.lightmaps = i1386
  i1384.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1385[31], i1384.lightProbes)
  i1384.lightmapsMode = i1385[32]
  i1384.mixedBakeMode = i1385[33]
  i1384.environmentLightingMode = i1385[34]
  i1384.ambientProbe = new pc.SphericalHarmonicsL2(i1385[35])
  request.r(i1385[36], i1385[37], 0, i1384, 'customReflection')
  request.r(i1385[38], i1385[39], 0, i1384, 'defaultReflection')
  i1384.defaultReflectionMode = i1385[40]
  i1384.defaultReflectionResolution = i1385[41]
  i1384.sunLightObjectId = i1385[42]
  i1384.pixelLightCount = i1385[43]
  i1384.defaultReflectionHDR = !!i1385[44]
  i1384.hasLightDataAsset = !!i1385[45]
  i1384.hasManualGenerate = !!i1385[46]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1391 = data
  request.r(i1391[0], i1391[1], 0, i1390, 'lightmapColor')
  request.r(i1391[2], i1391[3], 0, i1390, 'lightmapDirection')
  request.r(i1391[4], i1391[5], 0, i1390, 'shadowMask')
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1392 = root || new UnityEngine.LightProbes()
  var i1393 = data
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1401 = data
  var i1403 = i1401[0]
  var i1402 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1403.length; i += 1) {
    i1402.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1403[i + 0]));
  }
  i1400.ShaderCompilationErrors = i1402
  i1400.name = i1401[1]
  i1400.guid = i1401[2]
  var i1405 = i1401[3]
  var i1404 = []
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.push( i1405[i + 0] );
  }
  i1400.shaderDefinedKeywords = i1404
  var i1407 = i1401[4]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1407[i + 0]) );
  }
  i1400.passes = i1406
  var i1409 = i1401[5]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1409[i + 0]) );
  }
  i1400.usePasses = i1408
  var i1411 = i1401[6]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1411[i + 0]) );
  }
  i1400.defaultParameterValues = i1410
  request.r(i1401[7], i1401[8], 0, i1400, 'unityFallbackShader')
  i1400.readDepth = !!i1401[9]
  i1400.hasDepthOnlyPass = !!i1401[10]
  i1400.isCreatedByShaderGraph = !!i1401[11]
  i1400.disableBatching = !!i1401[12]
  i1400.compiled = !!i1401[13]
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1415 = data
  i1414.shaderName = i1415[0]
  i1414.errorMessage = i1415[1]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1418 = root || new pc.UnityShaderPass()
  var i1419 = data
  i1418.id = i1419[0]
  i1418.subShaderIndex = i1419[1]
  i1418.name = i1419[2]
  i1418.passType = i1419[3]
  i1418.grabPassTextureName = i1419[4]
  i1418.usePass = !!i1419[5]
  i1418.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[6], i1418.zTest)
  i1418.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[7], i1418.zWrite)
  i1418.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[8], i1418.culling)
  i1418.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1419[9], i1418.blending)
  i1418.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1419[10], i1418.alphaBlending)
  i1418.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[11], i1418.colorWriteMask)
  i1418.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[12], i1418.offsetUnits)
  i1418.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[13], i1418.offsetFactor)
  i1418.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[14], i1418.stencilRef)
  i1418.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[15], i1418.stencilReadMask)
  i1418.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1419[16], i1418.stencilWriteMask)
  i1418.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1419[17], i1418.stencilOp)
  i1418.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1419[18], i1418.stencilOpFront)
  i1418.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1419[19], i1418.stencilOpBack)
  var i1421 = i1419[20]
  var i1420 = []
  for(var i = 0; i < i1421.length; i += 1) {
    i1420.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1421[i + 0]) );
  }
  i1418.tags = i1420
  var i1423 = i1419[21]
  var i1422 = []
  for(var i = 0; i < i1423.length; i += 1) {
    i1422.push( i1423[i + 0] );
  }
  i1418.passDefinedKeywords = i1422
  var i1425 = i1419[22]
  var i1424 = []
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1425[i + 0]) );
  }
  i1418.passDefinedKeywordGroups = i1424
  var i1427 = i1419[23]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1427[i + 0]) );
  }
  i1418.variants = i1426
  var i1429 = i1419[24]
  var i1428 = []
  for(var i = 0; i < i1429.length; i += 1) {
    i1428.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1429[i + 0]) );
  }
  i1418.excludedVariants = i1428
  i1418.hasDepthReader = !!i1419[25]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1431 = data
  i1430.val = i1431[0]
  i1430.name = i1431[1]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1433 = data
  i1432.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1433[0], i1432.src)
  i1432.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1433[1], i1432.dst)
  i1432.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1433[2], i1432.op)
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1435 = data
  i1434.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1435[0], i1434.pass)
  i1434.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1435[1], i1434.fail)
  i1434.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1435[2], i1434.zFail)
  i1434.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1435[3], i1434.comp)
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1439 = data
  i1438.name = i1439[0]
  i1438.value = i1439[1]
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1443 = data
  var i1445 = i1443[0]
  var i1444 = []
  for(var i = 0; i < i1445.length; i += 1) {
    i1444.push( i1445[i + 0] );
  }
  i1442.keywords = i1444
  i1442.hasDiscard = !!i1443[1]
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1449 = data
  i1448.passId = i1449[0]
  i1448.subShaderIndex = i1449[1]
  var i1451 = i1449[2]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( i1451[i + 0] );
  }
  i1448.keywords = i1450
  i1448.vertexProgram = i1449[3]
  i1448.fragmentProgram = i1449[4]
  i1448.exportedForWebGl2 = !!i1449[5]
  i1448.readDepth = !!i1449[6]
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1455 = data
  request.r(i1455[0], i1455[1], 0, i1454, 'shader')
  i1454.pass = i1455[2]
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1459 = data
  i1458.name = i1459[0]
  i1458.type = i1459[1]
  i1458.value = new pc.Vec4( i1459[2], i1459[3], i1459[4], i1459[5] )
  i1458.textureValue = i1459[6]
  i1458.shaderPropertyFlag = i1459[7]
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1461 = data
  i1460.name = i1461[0]
  request.r(i1461[1], i1461[2], 0, i1460, 'texture')
  i1460.aabb = i1461[3]
  i1460.vertices = i1461[4]
  i1460.triangles = i1461[5]
  i1460.textureRect = UnityEngine.Rect.MinMaxRect(i1461[6], i1461[7], i1461[8], i1461[9])
  i1460.packedRect = UnityEngine.Rect.MinMaxRect(i1461[10], i1461[11], i1461[12], i1461[13])
  i1460.border = new pc.Vec4( i1461[14], i1461[15], i1461[16], i1461[17] )
  i1460.transparency = i1461[18]
  i1460.bounds = i1461[19]
  i1460.pixelsPerUnit = i1461[20]
  i1460.textureWidth = i1461[21]
  i1460.textureHeight = i1461[22]
  i1460.nativeSize = new pc.Vec2( i1461[23], i1461[24] )
  i1460.pivot = new pc.Vec2( i1461[25], i1461[26] )
  i1460.textureRectOffset = new pc.Vec2( i1461[27], i1461[28] )
  return i1460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1463 = data
  i1462.name = i1463[0]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1465 = data
  i1464.name = i1465[0]
  i1464.ascent = i1465[1]
  i1464.originalLineHeight = i1465[2]
  i1464.fontSize = i1465[3]
  var i1467 = i1465[4]
  var i1466 = []
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1467[i + 0]) );
  }
  i1464.characterInfo = i1466
  request.r(i1465[5], i1465[6], 0, i1464, 'texture')
  i1464.originalFontSize = i1465[7]
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1471 = data
  i1470.index = i1471[0]
  i1470.advance = i1471[1]
  i1470.bearing = i1471[2]
  i1470.glyphWidth = i1471[3]
  i1470.glyphHeight = i1471[4]
  i1470.minX = i1471[5]
  i1470.maxX = i1471[6]
  i1470.minY = i1471[7]
  i1470.maxY = i1471[8]
  i1470.uvBottomLeftX = i1471[9]
  i1470.uvBottomLeftY = i1471[10]
  i1470.uvBottomRightX = i1471[11]
  i1470.uvBottomRightY = i1471[12]
  i1470.uvTopLeftX = i1471[13]
  i1470.uvTopLeftY = i1471[14]
  i1470.uvTopRightX = i1471[15]
  i1470.uvTopRightY = i1471[16]
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1473 = data
  i1472.name = i1473[0]
  i1472.bytes64 = i1473[1]
  i1472.data = i1473[2]
  return i1472
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1474 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1475 = data
  var i1477 = i1475[0]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 2) {
  request.r(i1477[i + 0], i1477[i + 1], 2, i1476, '')
  }
  i1474.atlasAssets = i1476
  i1474.scale = i1475[1]
  request.r(i1475[2], i1475[3], 0, i1474, 'skeletonJSON')
  i1474.isUpgradingBlendModeMaterials = !!i1475[4]
  i1474.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1475[5], i1474.blendModeMaterials)
  var i1479 = i1475[6]
  var i1478 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1479.length; i += 2) {
  request.r(i1479[i + 0], i1479[i + 1], 1, i1478, '')
  }
  i1474.skeletonDataModifiers = i1478
  var i1481 = i1475[7]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( i1481[i + 0] );
  }
  i1474.fromAnimation = i1480
  var i1483 = i1475[8]
  var i1482 = []
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.push( i1483[i + 0] );
  }
  i1474.toAnimation = i1482
  i1474.duration = i1475[9]
  i1474.defaultMix = i1475[10]
  request.r(i1475[11], i1475[12], 0, i1474, 'controller')
  return i1474
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1486 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1487 = data
  i1486.applyAdditiveMaterial = !!i1487[0]
  var i1489 = i1487[1]
  var i1488 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1489[i + 0]));
  }
  i1486.additiveMaterials = i1488
  var i1491 = i1487[2]
  var i1490 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1491[i + 0]));
  }
  i1486.multiplyMaterials = i1490
  var i1493 = i1487[3]
  var i1492 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1493.length; i += 1) {
    i1492.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1493[i + 0]));
  }
  i1486.screenMaterials = i1492
  i1486.requiresBlendModeMaterials = !!i1487[4]
  return i1486
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1496 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1497 = data
  i1496.pageName = i1497[0]
  request.r(i1497[1], i1497[2], 0, i1496, 'material')
  return i1496
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1500 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1501 = data
  request.r(i1501[0], i1501[1], 0, i1500, 'atlasFile')
  var i1503 = i1501[2]
  var i1502 = []
  for(var i = 0; i < i1503.length; i += 2) {
  request.r(i1503[i + 0], i1503[i + 1], 2, i1502, '')
  }
  i1500.materials = i1502
  i1500.textureLoadingMode = i1501[3]
  request.r(i1501[4], i1501[5], 0, i1500, 'onDemandTextureLoader')
  return i1500
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1506 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1507 = data
  i1506.useSafeMode = !!i1507[0]
  i1506.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1507[1], i1506.safeModeOptions)
  i1506.timeScale = i1507[2]
  i1506.unscaledTimeScale = i1507[3]
  i1506.useSmoothDeltaTime = !!i1507[4]
  i1506.maxSmoothUnscaledTime = i1507[5]
  i1506.rewindCallbackMode = i1507[6]
  i1506.showUnityEditorReport = !!i1507[7]
  i1506.logBehaviour = i1507[8]
  i1506.drawGizmos = !!i1507[9]
  i1506.defaultRecyclable = !!i1507[10]
  i1506.defaultAutoPlay = i1507[11]
  i1506.defaultUpdateType = i1507[12]
  i1506.defaultTimeScaleIndependent = !!i1507[13]
  i1506.defaultEaseType = i1507[14]
  i1506.defaultEaseOvershootOrAmplitude = i1507[15]
  i1506.defaultEasePeriod = i1507[16]
  i1506.defaultAutoKill = !!i1507[17]
  i1506.defaultLoopType = i1507[18]
  i1506.debugMode = !!i1507[19]
  i1506.debugStoreTargetId = !!i1507[20]
  i1506.showPreviewPanel = !!i1507[21]
  i1506.storeSettingsLocation = i1507[22]
  i1506.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1507[23], i1506.modules)
  i1506.createASMDEF = !!i1507[24]
  i1506.showPlayingTweens = !!i1507[25]
  i1506.showPausedTweens = !!i1507[26]
  return i1506
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1508 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1509 = data
  i1508.logBehaviour = i1509[0]
  i1508.nestedTweenFailureBehaviour = i1509[1]
  return i1508
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1510 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1511 = data
  i1510.showPanel = !!i1511[0]
  i1510.audioEnabled = !!i1511[1]
  i1510.physicsEnabled = !!i1511[2]
  i1510.physics2DEnabled = !!i1511[3]
  i1510.spriteEnabled = !!i1511[4]
  i1510.uiEnabled = !!i1511[5]
  i1510.textMeshProEnabled = !!i1511[6]
  i1510.tk2DEnabled = !!i1511[7]
  i1510.deAudioEnabled = !!i1511[8]
  i1510.deUnityExtendedEnabled = !!i1511[9]
  i1510.epoOutlineEnabled = !!i1511[10]
  return i1510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1513 = data
  var i1515 = i1513[0]
  var i1514 = []
  for(var i = 0; i < i1515.length; i += 1) {
    i1514.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1515[i + 0]) );
  }
  i1512.files = i1514
  i1512.componentToPrefabIds = i1513[1]
  return i1512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1519 = data
  i1518.path = i1519[0]
  request.r(i1519[1], i1519[2], 0, i1518, 'unityObject')
  return i1518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1520 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1521 = data
  var i1523 = i1521[0]
  var i1522 = []
  for(var i = 0; i < i1523.length; i += 1) {
    i1522.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1523[i + 0]) );
  }
  i1520.scriptsExecutionOrder = i1522
  var i1525 = i1521[1]
  var i1524 = []
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1525[i + 0]) );
  }
  i1520.sortingLayers = i1524
  var i1527 = i1521[2]
  var i1526 = []
  for(var i = 0; i < i1527.length; i += 1) {
    i1526.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1527[i + 0]) );
  }
  i1520.cullingLayers = i1526
  i1520.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1521[3], i1520.timeSettings)
  i1520.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1521[4], i1520.physicsSettings)
  i1520.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1521[5], i1520.physics2DSettings)
  i1520.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1521[6], i1520.qualitySettings)
  i1520.enableRealtimeShadows = !!i1521[7]
  i1520.enableAutoInstancing = !!i1521[8]
  i1520.enableStaticBatching = !!i1521[9]
  i1520.enableDynamicBatching = !!i1521[10]
  i1520.usePreservativeDynamicBatching = !!i1521[11]
  i1520.lightmapEncodingQuality = i1521[12]
  i1520.desiredColorSpace = i1521[13]
  var i1529 = i1521[14]
  var i1528 = []
  for(var i = 0; i < i1529.length; i += 1) {
    i1528.push( i1529[i + 0] );
  }
  i1520.allTags = i1528
  return i1520
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1532 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1533 = data
  i1532.name = i1533[0]
  i1532.value = i1533[1]
  return i1532
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1537 = data
  i1536.id = i1537[0]
  i1536.name = i1537[1]
  i1536.value = i1537[2]
  return i1536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1541 = data
  i1540.id = i1541[0]
  i1540.name = i1541[1]
  return i1540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1543 = data
  i1542.fixedDeltaTime = i1543[0]
  i1542.maximumDeltaTime = i1543[1]
  i1542.timeScale = i1543[2]
  i1542.maximumParticleTimestep = i1543[3]
  return i1542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1545 = data
  i1544.gravity = new pc.Vec3( i1545[0], i1545[1], i1545[2] )
  i1544.defaultSolverIterations = i1545[3]
  i1544.bounceThreshold = i1545[4]
  i1544.autoSyncTransforms = !!i1545[5]
  i1544.autoSimulation = !!i1545[6]
  var i1547 = i1545[7]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 1) {
    i1546.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1547[i + 0]) );
  }
  i1544.collisionMatrix = i1546
  return i1544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1551 = data
  i1550.enabled = !!i1551[0]
  i1550.layerId = i1551[1]
  i1550.otherLayerId = i1551[2]
  return i1550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1553 = data
  request.r(i1553[0], i1553[1], 0, i1552, 'material')
  i1552.gravity = new pc.Vec2( i1553[2], i1553[3] )
  i1552.positionIterations = i1553[4]
  i1552.velocityIterations = i1553[5]
  i1552.velocityThreshold = i1553[6]
  i1552.maxLinearCorrection = i1553[7]
  i1552.maxAngularCorrection = i1553[8]
  i1552.maxTranslationSpeed = i1553[9]
  i1552.maxRotationSpeed = i1553[10]
  i1552.baumgarteScale = i1553[11]
  i1552.baumgarteTOIScale = i1553[12]
  i1552.timeToSleep = i1553[13]
  i1552.linearSleepTolerance = i1553[14]
  i1552.angularSleepTolerance = i1553[15]
  i1552.defaultContactOffset = i1553[16]
  i1552.autoSimulation = !!i1553[17]
  i1552.queriesHitTriggers = !!i1553[18]
  i1552.queriesStartInColliders = !!i1553[19]
  i1552.callbacksOnDisable = !!i1553[20]
  i1552.reuseCollisionCallbacks = !!i1553[21]
  i1552.autoSyncTransforms = !!i1553[22]
  var i1555 = i1553[23]
  var i1554 = []
  for(var i = 0; i < i1555.length; i += 1) {
    i1554.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1555[i + 0]) );
  }
  i1552.collisionMatrix = i1554
  return i1552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1559 = data
  i1558.enabled = !!i1559[0]
  i1558.layerId = i1559[1]
  i1558.otherLayerId = i1559[2]
  return i1558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1561 = data
  var i1563 = i1561[0]
  var i1562 = []
  for(var i = 0; i < i1563.length; i += 1) {
    i1562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1563[i + 0]) );
  }
  i1560.qualityLevels = i1562
  var i1565 = i1561[1]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( i1565[i + 0] );
  }
  i1560.names = i1564
  i1560.shadows = i1561[2]
  i1560.anisotropicFiltering = i1561[3]
  i1560.antiAliasing = i1561[4]
  i1560.lodBias = i1561[5]
  i1560.shadowCascades = i1561[6]
  i1560.shadowDistance = i1561[7]
  i1560.shadowmaskMode = i1561[8]
  i1560.shadowProjection = i1561[9]
  i1560.shadowResolution = i1561[10]
  i1560.softParticles = !!i1561[11]
  i1560.softVegetation = !!i1561[12]
  i1560.activeColorSpace = i1561[13]
  i1560.desiredColorSpace = i1561[14]
  i1560.masterTextureLimit = i1561[15]
  i1560.maxQueuedFrames = i1561[16]
  i1560.particleRaycastBudget = i1561[17]
  i1560.pixelLightCount = i1561[18]
  i1560.realtimeReflectionProbes = !!i1561[19]
  i1560.shadowCascade2Split = i1561[20]
  i1560.shadowCascade4Split = new pc.Vec3( i1561[21], i1561[22], i1561[23] )
  i1560.streamingMipmapsActive = !!i1561[24]
  i1560.vSyncCount = i1561[25]
  i1560.asyncUploadBufferSize = i1561[26]
  i1560.asyncUploadTimeSlice = i1561[27]
  i1560.billboardsFaceCameraPosition = !!i1561[28]
  i1560.shadowNearPlaneOffset = i1561[29]
  i1560.streamingMipmapsMemoryBudget = i1561[30]
  i1560.maximumLODLevel = i1561[31]
  i1560.streamingMipmapsAddAllCameras = !!i1561[32]
  i1560.streamingMipmapsMaxLevelReduction = i1561[33]
  i1560.streamingMipmapsRenderersPerFrame = i1561[34]
  i1560.resolutionScalingFixedDPIFactor = i1561[35]
  i1560.streamingMipmapsMaxFileIORequests = i1561[36]
  i1560.currentQualityLevel = i1561[37]
  return i1560
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[20],"74":[75],"76":[7],"77":[11,7],"78":[69],"20":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"118":[7],"119":[7],"120":[7],"16":[7],"13":[11,7],"121":[7],"122":[5],"123":[5],"6":[5],"124":[5],"125":[2],"126":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","TeaGameController","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.GameObject","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.CanvasGroup","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "147.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V04_NgocNDL";

Deserializers.lunaAppID = "44827";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1926";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4836";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, particle-system, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "ac66b987-61b4-41b8-b682-43f9516f39f0";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

