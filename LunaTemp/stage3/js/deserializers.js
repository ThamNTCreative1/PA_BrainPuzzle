var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1122 = root || request.c( 'UnityEngine.JointSpring' )
  var i1123 = data
  i1122.spring = i1123[0]
  i1122.damper = i1123[1]
  i1122.targetPosition = i1123[2]
  return i1122
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1124 = root || request.c( 'UnityEngine.JointMotor' )
  var i1125 = data
  i1124.m_TargetVelocity = i1125[0]
  i1124.m_Force = i1125[1]
  i1124.m_FreeSpin = i1125[2]
  return i1124
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1126 = root || request.c( 'UnityEngine.JointLimits' )
  var i1127 = data
  i1126.m_Min = i1127[0]
  i1126.m_Max = i1127[1]
  i1126.m_Bounciness = i1127[2]
  i1126.m_BounceMinVelocity = i1127[3]
  i1126.m_ContactDistance = i1127[4]
  i1126.minBounce = i1127[5]
  i1126.maxBounce = i1127[6]
  return i1126
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1128 = root || request.c( 'UnityEngine.JointDrive' )
  var i1129 = data
  i1128.m_PositionSpring = i1129[0]
  i1128.m_PositionDamper = i1129[1]
  i1128.m_MaximumForce = i1129[2]
  i1128.m_UseAcceleration = i1129[3]
  return i1128
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1130 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1131 = data
  i1130.m_Spring = i1131[0]
  i1130.m_Damper = i1131[1]
  return i1130
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1132 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1133 = data
  i1132.m_Limit = i1133[0]
  i1132.m_Bounciness = i1133[1]
  i1132.m_ContactDistance = i1133[2]
  return i1132
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1134 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1135 = data
  i1134.m_ExtremumSlip = i1135[0]
  i1134.m_ExtremumValue = i1135[1]
  i1134.m_AsymptoteSlip = i1135[2]
  i1134.m_AsymptoteValue = i1135[3]
  i1134.m_Stiffness = i1135[4]
  return i1134
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1136 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1137 = data
  i1136.m_LowerAngle = i1137[0]
  i1136.m_UpperAngle = i1137[1]
  return i1136
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1138 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1139 = data
  i1138.m_MotorSpeed = i1139[0]
  i1138.m_MaximumMotorTorque = i1139[1]
  return i1138
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1140 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1141 = data
  i1140.m_DampingRatio = i1141[0]
  i1140.m_Frequency = i1141[1]
  i1140.m_Angle = i1141[2]
  return i1140
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1143 = data
  i1142.m_LowerTranslation = i1143[0]
  i1142.m_UpperTranslation = i1143[1]
  return i1142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1145 = data
  i1144.name = i1145[0]
  i1144.width = i1145[1]
  i1144.height = i1145[2]
  i1144.mipmapCount = i1145[3]
  i1144.anisoLevel = i1145[4]
  i1144.filterMode = i1145[5]
  i1144.hdr = !!i1145[6]
  i1144.format = i1145[7]
  i1144.wrapMode = i1145[8]
  i1144.alphaIsTransparency = !!i1145[9]
  i1144.alphaSource = i1145[10]
  i1144.graphicsFormat = i1145[11]
  i1144.sRGBTexture = !!i1145[12]
  i1144.desiredColorSpace = i1145[13]
  i1144.wrapU = i1145[14]
  i1144.wrapV = i1145[15]
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1146 = root || new pc.UnityMaterial()
  var i1147 = data
  i1146.name = i1147[0]
  request.r(i1147[1], i1147[2], 0, i1146, 'shader')
  i1146.renderQueue = i1147[3]
  i1146.enableInstancing = !!i1147[4]
  var i1149 = i1147[5]
  var i1148 = []
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1149[i + 0]) );
  }
  i1146.floatParameters = i1148
  var i1151 = i1147[6]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 1) {
    i1150.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1151[i + 0]) );
  }
  i1146.colorParameters = i1150
  var i1153 = i1147[7]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 1) {
    i1152.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1153[i + 0]) );
  }
  i1146.vectorParameters = i1152
  var i1155 = i1147[8]
  var i1154 = []
  for(var i = 0; i < i1155.length; i += 1) {
    i1154.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1155[i + 0]) );
  }
  i1146.textureParameters = i1154
  var i1157 = i1147[9]
  var i1156 = []
  for(var i = 0; i < i1157.length; i += 1) {
    i1156.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1157[i + 0]) );
  }
  i1146.materialFlags = i1156
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1161 = data
  i1160.name = i1161[0]
  i1160.value = i1161[1]
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1165 = data
  i1164.name = i1165[0]
  i1164.value = new pc.Color(i1165[1], i1165[2], i1165[3], i1165[4])
  return i1164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1169 = data
  i1168.name = i1169[0]
  i1168.value = new pc.Vec4( i1169[1], i1169[2], i1169[3], i1169[4] )
  return i1168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1173 = data
  i1172.name = i1173[0]
  request.r(i1173[1], i1173[2], 0, i1172, 'value')
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1177 = data
  i1176.name = i1177[0]
  i1176.enabled = !!i1177[1]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1179 = data
  i1178.name = i1179[0]
  i1178.index = i1179[1]
  i1178.startup = !!i1179[2]
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1181 = data
  i1180.aspect = i1181[0]
  i1180.orthographic = !!i1181[1]
  i1180.orthographicSize = i1181[2]
  i1180.backgroundColor = new pc.Color(i1181[3], i1181[4], i1181[5], i1181[6])
  i1180.nearClipPlane = i1181[7]
  i1180.farClipPlane = i1181[8]
  i1180.fieldOfView = i1181[9]
  i1180.depth = i1181[10]
  i1180.clearFlags = i1181[11]
  i1180.cullingMask = i1181[12]
  i1180.rect = i1181[13]
  request.r(i1181[14], i1181[15], 0, i1180, 'targetTexture')
  i1180.usePhysicalProperties = !!i1181[16]
  i1180.focalLength = i1181[17]
  i1180.sensorSize = new pc.Vec2( i1181[18], i1181[19] )
  i1180.lensShift = new pc.Vec2( i1181[20], i1181[21] )
  i1180.gateFit = i1181[22]
  i1180.commandBufferCount = i1181[23]
  i1180.cameraType = i1181[24]
  i1180.enabled = !!i1181[25]
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1183 = data
  i1182.name = i1183[0]
  i1182.tagId = i1183[1]
  i1182.enabled = !!i1183[2]
  i1182.isStatic = !!i1183[3]
  i1182.layer = i1183[4]
  return i1182
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1184 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1185 = data
  request.r(i1185[0], i1185[1], 0, i1184, 'm_FirstSelected')
  i1184.m_sendNavigationEvents = !!i1185[2]
  i1184.m_DragThreshold = i1185[3]
  return i1184
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1186 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1187 = data
  i1186.m_HorizontalAxis = i1187[0]
  i1186.m_VerticalAxis = i1187[1]
  i1186.m_SubmitButton = i1187[2]
  i1186.m_CancelButton = i1187[3]
  i1186.m_InputActionsPerSecond = i1187[4]
  i1186.m_RepeatDelay = i1187[5]
  i1186.m_ForceModuleActive = !!i1187[6]
  i1186.m_SendPointerHoverToParent = !!i1187[7]
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1189 = data
  i1188.pivot = new pc.Vec2( i1189[0], i1189[1] )
  i1188.anchorMin = new pc.Vec2( i1189[2], i1189[3] )
  i1188.anchorMax = new pc.Vec2( i1189[4], i1189[5] )
  i1188.sizeDelta = new pc.Vec2( i1189[6], i1189[7] )
  i1188.anchoredPosition3D = new pc.Vec3( i1189[8], i1189[9], i1189[10] )
  i1188.rotation = new pc.Quat(i1189[11], i1189[12], i1189[13], i1189[14])
  i1188.scale = new pc.Vec3( i1189[15], i1189[16], i1189[17] )
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1191 = data
  i1190.planeDistance = i1191[0]
  i1190.referencePixelsPerUnit = i1191[1]
  i1190.isFallbackOverlay = !!i1191[2]
  i1190.renderMode = i1191[3]
  i1190.renderOrder = i1191[4]
  i1190.sortingLayerName = i1191[5]
  i1190.sortingOrder = i1191[6]
  i1190.scaleFactor = i1191[7]
  request.r(i1191[8], i1191[9], 0, i1190, 'worldCamera')
  i1190.overrideSorting = !!i1191[10]
  i1190.pixelPerfect = !!i1191[11]
  i1190.targetDisplay = i1191[12]
  i1190.overridePixelPerfect = !!i1191[13]
  i1190.enabled = !!i1191[14]
  return i1190
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1192 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1193 = data
  i1192.m_UiScaleMode = i1193[0]
  i1192.m_ReferencePixelsPerUnit = i1193[1]
  i1192.m_ScaleFactor = i1193[2]
  i1192.m_ReferenceResolution = new pc.Vec2( i1193[3], i1193[4] )
  i1192.m_ScreenMatchMode = i1193[5]
  i1192.m_MatchWidthOrHeight = i1193[6]
  i1192.m_PhysicalUnit = i1193[7]
  i1192.m_FallbackScreenDPI = i1193[8]
  i1192.m_DefaultSpriteDPI = i1193[9]
  i1192.m_DynamicPixelsPerUnit = i1193[10]
  i1192.m_PresetInfoIsWorld = !!i1193[11]
  return i1192
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1194 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1195 = data
  i1194.m_IgnoreReversedGraphics = !!i1195[0]
  i1194.m_BlockingObjects = i1195[1]
  i1194.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1195[2] )
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1197 = data
  i1196.cullTransparentMesh = !!i1197[0]
  return i1196
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1198 = root || request.c( 'UnityEngine.UI.Image' )
  var i1199 = data
  request.r(i1199[0], i1199[1], 0, i1198, 'm_Sprite')
  i1198.m_Type = i1199[2]
  i1198.m_PreserveAspect = !!i1199[3]
  i1198.m_FillCenter = !!i1199[4]
  i1198.m_FillMethod = i1199[5]
  i1198.m_FillAmount = i1199[6]
  i1198.m_FillClockwise = !!i1199[7]
  i1198.m_FillOrigin = i1199[8]
  i1198.m_UseSpriteMesh = !!i1199[9]
  i1198.m_PixelsPerUnitMultiplier = i1199[10]
  request.r(i1199[11], i1199[12], 0, i1198, 'm_Material')
  i1198.m_Maskable = !!i1199[13]
  i1198.m_Color = new pc.Color(i1199[14], i1199[15], i1199[16], i1199[17])
  i1198.m_RaycastTarget = !!i1199[18]
  i1198.m_RaycastPadding = new pc.Vec4( i1199[19], i1199[20], i1199[21], i1199[22] )
  return i1198
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1200 = root || request.c( 'UnityEngine.UI.Text' )
  var i1201 = data
  i1200.m_FontData = request.d('UnityEngine.UI.FontData', i1201[0], i1200.m_FontData)
  i1200.m_Text = i1201[1]
  request.r(i1201[2], i1201[3], 0, i1200, 'm_Material')
  i1200.m_Maskable = !!i1201[4]
  i1200.m_Color = new pc.Color(i1201[5], i1201[6], i1201[7], i1201[8])
  i1200.m_RaycastTarget = !!i1201[9]
  i1200.m_RaycastPadding = new pc.Vec4( i1201[10], i1201[11], i1201[12], i1201[13] )
  return i1200
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1202 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1203 = data
  request.r(i1203[0], i1203[1], 0, i1202, 'm_Font')
  i1202.m_FontSize = i1203[2]
  i1202.m_FontStyle = i1203[3]
  i1202.m_BestFit = !!i1203[4]
  i1202.m_MinSize = i1203[5]
  i1202.m_MaxSize = i1203[6]
  i1202.m_Alignment = i1203[7]
  i1202.m_AlignByGeometry = !!i1203[8]
  i1202.m_RichText = !!i1203[9]
  i1202.m_HorizontalOverflow = i1203[10]
  i1202.m_VerticalOverflow = i1203[11]
  i1202.m_LineSpacing = i1203[12]
  return i1202
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1204 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1205 = data
  request.r(i1205[0], i1205[1], 0, i1204, 'm_FillRect')
  request.r(i1205[2], i1205[3], 0, i1204, 'm_HandleRect')
  i1204.m_Direction = i1205[4]
  i1204.m_MinValue = i1205[5]
  i1204.m_MaxValue = i1205[6]
  i1204.m_WholeNumbers = !!i1205[7]
  i1204.m_Value = i1205[8]
  i1204.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1205[9], i1204.m_OnValueChanged)
  i1204.m_Navigation = request.d('UnityEngine.UI.Navigation', i1205[10], i1204.m_Navigation)
  i1204.m_Transition = i1205[11]
  i1204.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1205[12], i1204.m_Colors)
  i1204.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1205[13], i1204.m_SpriteState)
  i1204.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1205[14], i1204.m_AnimationTriggers)
  i1204.m_Interactable = !!i1205[15]
  request.r(i1205[16], i1205[17], 0, i1204, 'm_TargetGraphic')
  return i1204
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1206 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1207 = data
  i1206.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1207[0], i1206.m_PersistentCalls)
  return i1206
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1208 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1209 = data
  var i1211 = i1209[0]
  var i1210 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1211.length; i += 1) {
    i1210.add(request.d('UnityEngine.Events.PersistentCall', i1211[i + 0]));
  }
  i1208.m_Calls = i1210
  return i1208
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1214 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1215 = data
  request.r(i1215[0], i1215[1], 0, i1214, 'm_Target')
  i1214.m_TargetAssemblyTypeName = i1215[2]
  i1214.m_MethodName = i1215[3]
  i1214.m_Mode = i1215[4]
  i1214.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1215[5], i1214.m_Arguments)
  i1214.m_CallState = i1215[6]
  return i1214
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1216 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1217 = data
  i1216.m_Mode = i1217[0]
  i1216.m_WrapAround = !!i1217[1]
  request.r(i1217[2], i1217[3], 0, i1216, 'm_SelectOnUp')
  request.r(i1217[4], i1217[5], 0, i1216, 'm_SelectOnDown')
  request.r(i1217[6], i1217[7], 0, i1216, 'm_SelectOnLeft')
  request.r(i1217[8], i1217[9], 0, i1216, 'm_SelectOnRight')
  return i1216
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1218 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1219 = data
  i1218.m_NormalColor = new pc.Color(i1219[0], i1219[1], i1219[2], i1219[3])
  i1218.m_HighlightedColor = new pc.Color(i1219[4], i1219[5], i1219[6], i1219[7])
  i1218.m_PressedColor = new pc.Color(i1219[8], i1219[9], i1219[10], i1219[11])
  i1218.m_SelectedColor = new pc.Color(i1219[12], i1219[13], i1219[14], i1219[15])
  i1218.m_DisabledColor = new pc.Color(i1219[16], i1219[17], i1219[18], i1219[19])
  i1218.m_ColorMultiplier = i1219[20]
  i1218.m_FadeDuration = i1219[21]
  return i1218
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1220 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1221 = data
  request.r(i1221[0], i1221[1], 0, i1220, 'm_HighlightedSprite')
  request.r(i1221[2], i1221[3], 0, i1220, 'm_PressedSprite')
  request.r(i1221[4], i1221[5], 0, i1220, 'm_SelectedSprite')
  request.r(i1221[6], i1221[7], 0, i1220, 'm_DisabledSprite')
  return i1220
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1222 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1223 = data
  i1222.m_NormalTrigger = i1223[0]
  i1222.m_HighlightedTrigger = i1223[1]
  i1222.m_PressedTrigger = i1223[2]
  i1222.m_SelectedTrigger = i1223[3]
  i1222.m_DisabledTrigger = i1223[4]
  return i1222
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1224 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1225 = data
  i1224.m_ShowMaskGraphic = !!i1225[0]
  return i1224
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1226 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1227 = data
  request.r(i1227[0], i1227[1], 0, i1226, 'skeletonDataAsset')
  request.r(i1227[2], i1227[3], 0, i1226, 'additiveMaterial')
  request.r(i1227[4], i1227[5], 0, i1226, 'multiplyMaterial')
  request.r(i1227[6], i1227[7], 0, i1226, 'screenMaterial')
  i1226.initialSkinName = i1227[8]
  i1226.initialFlipX = !!i1227[9]
  i1226.initialFlipY = !!i1227[10]
  i1226.startingAnimation = i1227[11]
  i1226.startingLoop = !!i1227[12]
  i1226.timeScale = i1227[13]
  i1226.freeze = !!i1227[14]
  i1226.layoutScaleMode = i1227[15]
  i1226.updateWhenInvisible = i1227[16]
  i1226.allowMultipleCanvasRenderers = !!i1227[17]
  var i1229 = i1227[18]
  var i1228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1229.length; i += 2) {
  request.r(i1229[i + 0], i1229[i + 1], 1, i1228, '')
  }
  i1226.canvasRenderers = i1228
  i1226.enableSeparatorSlots = !!i1227[19]
  i1226.updateSeparatorPartLocation = !!i1227[20]
  i1226.updateSeparatorPartScale = !!i1227[21]
  i1226.disableMeshAssignmentOnOverride = !!i1227[22]
  i1226.referenceSize = new pc.Vec2( i1227[23], i1227[24] )
  i1226.referenceScale = i1227[25]
  i1226.rectTransformSize = new pc.Vec2( i1227[26], i1227[27] )
  i1226.editReferenceRect = !!i1227[28]
  var i1231 = i1227[29]
  var i1230 = []
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.push( i1231[i + 0] );
  }
  i1226.separatorSlotNames = i1230
  var i1233 = i1227[30]
  var i1232 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1233.length; i += 2) {
  request.r(i1233[i + 0], i1233[i + 1], 1, i1232, '')
  }
  i1226.separatorParts = i1232
  i1226.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1227[31], i1226.meshGenerator)
  i1226.updateTiming = i1227[32]
  i1226.unscaledTime = !!i1227[33]
  request.r(i1227[34], i1227[35], 0, i1226, 'm_Material')
  i1226.m_Maskable = !!i1227[36]
  i1226.m_Color = new pc.Color(i1227[37], i1227[38], i1227[39], i1227[40])
  i1226.m_RaycastTarget = !!i1227[41]
  i1226.m_RaycastPadding = new pc.Vec4( i1227[42], i1227[43], i1227[44], i1227[45] )
  return i1226
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1240 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1241 = data
  i1240.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1241[0], i1240.settings)
  return i1240
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1242 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1243 = data
  i1242.useClipping = !!i1243[0]
  i1242.zSpacing = i1243[1]
  i1242.pmaVertexColors = !!i1243[2]
  i1242.tintBlack = !!i1243[3]
  i1242.canvasGroupTintBlack = !!i1243[4]
  i1242.calculateTangents = !!i1243[5]
  i1242.addNormals = !!i1243[6]
  i1242.immutableTriangles = !!i1243[7]
  return i1242
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i1244 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i1245 = data
  request.r(i1245[0], i1245[1], 0, i1244, 'm_Material')
  i1244.m_Maskable = !!i1245[2]
  i1244.m_Color = new pc.Color(i1245[3], i1245[4], i1245[5], i1245[6])
  i1244.m_RaycastTarget = !!i1245[7]
  i1244.m_RaycastPadding = new pc.Vec4( i1245[8], i1245[9], i1245[10], i1245[11] )
  return i1244
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.UI.Button' )
  var i1247 = data
  i1246.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1247[0], i1246.m_OnClick)
  i1246.m_Navigation = request.d('UnityEngine.UI.Navigation', i1247[1], i1246.m_Navigation)
  i1246.m_Transition = i1247[2]
  i1246.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1247[3], i1246.m_Colors)
  i1246.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1247[4], i1246.m_SpriteState)
  i1246.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1247[5], i1246.m_AnimationTriggers)
  i1246.m_Interactable = !!i1247[6]
  request.r(i1247[7], i1247[8], 0, i1246, 'm_TargetGraphic')
  return i1246
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1248 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1249 = data
  i1248.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1249[0], i1248.m_PersistentCalls)
  return i1248
}

Deserializers["Level93Scratch"] = function (request, data, root) {
  var i1250 = root || request.c( 'Level93Scratch' )
  var i1251 = data
  request.r(i1251[0], i1251[1], 0, i1250, 'screenFlash')
  request.r(i1251[2], i1251[3], 0, i1250, 'hurtSound')
  request.r(i1251[4], i1251[5], 0, i1250, 'm_Material')
  i1250.m_Maskable = !!i1251[6]
  i1250.m_Color = new pc.Color(i1251[7], i1251[8], i1251[9], i1251[10])
  i1250.m_RaycastTarget = !!i1251[11]
  i1250.m_RaycastPadding = new pc.Vec4( i1251[12], i1251[13], i1251[14], i1251[15] )
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1253 = data
  request.r(i1253[0], i1253[1], 0, i1252, 'clip')
  request.r(i1253[2], i1253[3], 0, i1252, 'outputAudioMixerGroup')
  i1252.playOnAwake = !!i1253[4]
  i1252.loop = !!i1253[5]
  i1252.time = i1253[6]
  i1252.volume = i1253[7]
  i1252.pitch = i1253[8]
  i1252.enabled = !!i1253[9]
  return i1252
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1254 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1255 = data
  i1254.targetIsSelf = !!i1255[0]
  request.r(i1255[1], i1255[2], 0, i1254, 'targetGO')
  i1254.tweenTargetIsTargetGO = !!i1255[3]
  i1254.delay = i1255[4]
  i1254.duration = i1255[5]
  i1254.easeType = i1255[6]
  i1254.easeCurve = new pc.AnimationCurve( { keys_flow: i1255[7] } )
  i1254.loopType = i1255[8]
  i1254.loops = i1255[9]
  i1254.id = i1255[10]
  i1254.isRelative = !!i1255[11]
  i1254.isFrom = !!i1255[12]
  i1254.isIndependentUpdate = !!i1255[13]
  i1254.autoKill = !!i1255[14]
  i1254.autoGenerate = !!i1255[15]
  i1254.isActive = !!i1255[16]
  i1254.isValid = !!i1255[17]
  request.r(i1255[18], i1255[19], 0, i1254, 'target')
  i1254.animationType = i1255[20]
  i1254.targetType = i1255[21]
  i1254.forcedTargetType = i1255[22]
  i1254.autoPlay = !!i1255[23]
  i1254.useTargetAsV3 = !!i1255[24]
  i1254.endValueFloat = i1255[25]
  i1254.endValueV3 = new pc.Vec3( i1255[26], i1255[27], i1255[28] )
  i1254.endValueV2 = new pc.Vec2( i1255[29], i1255[30] )
  i1254.endValueColor = new pc.Color(i1255[31], i1255[32], i1255[33], i1255[34])
  i1254.endValueString = i1255[35]
  i1254.endValueRect = UnityEngine.Rect.MinMaxRect(i1255[36], i1255[37], i1255[38], i1255[39])
  request.r(i1255[40], i1255[41], 0, i1254, 'endValueTransform')
  i1254.optionalBool0 = !!i1255[42]
  i1254.optionalBool1 = !!i1255[43]
  i1254.optionalFloat0 = i1255[44]
  i1254.optionalInt0 = i1255[45]
  i1254.optionalRotationMode = i1255[46]
  i1254.optionalScrambleMode = i1255[47]
  i1254.optionalShakeRandomnessMode = i1255[48]
  i1254.optionalString = i1255[49]
  i1254.updateType = i1255[50]
  i1254.isSpeedBased = !!i1255[51]
  i1254.hasOnStart = !!i1255[52]
  i1254.hasOnPlay = !!i1255[53]
  i1254.hasOnUpdate = !!i1255[54]
  i1254.hasOnStepComplete = !!i1255[55]
  i1254.hasOnComplete = !!i1255[56]
  i1254.hasOnTweenCreated = !!i1255[57]
  i1254.hasOnRewind = !!i1255[58]
  i1254.onStart = request.d('UnityEngine.Events.UnityEvent', i1255[59], i1254.onStart)
  i1254.onPlay = request.d('UnityEngine.Events.UnityEvent', i1255[60], i1254.onPlay)
  i1254.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1255[61], i1254.onUpdate)
  i1254.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1255[62], i1254.onStepComplete)
  i1254.onComplete = request.d('UnityEngine.Events.UnityEvent', i1255[63], i1254.onComplete)
  i1254.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1255[64], i1254.onTweenCreated)
  i1254.onRewind = request.d('UnityEngine.Events.UnityEvent', i1255[65], i1254.onRewind)
  return i1254
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1256 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1257 = data
  i1256.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1257[0], i1256.m_PersistentCalls)
  return i1256
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1258 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1259 = data
  request.r(i1259[0], i1259[1], 0, i1258, 'm_Texture')
  i1258.m_UVRect = UnityEngine.Rect.MinMaxRect(i1259[2], i1259[3], i1259[4], i1259[5])
  request.r(i1259[6], i1259[7], 0, i1258, 'm_Material')
  i1258.m_Maskable = !!i1259[8]
  i1258.m_Color = new pc.Color(i1259[9], i1259[10], i1259[11], i1259[12])
  i1258.m_RaycastTarget = !!i1259[13]
  i1258.m_RaycastPadding = new pc.Vec4( i1259[14], i1259[15], i1259[16], i1259[17] )
  return i1258
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1260 = root || request.c( 'LunaController' )
  var i1261 = data
  i1260.TimePlay = i1261[0]
  i1260.CountPlay = i1261[1]
  i1260.TryAgainLimit = i1261[2]
  i1260.BGColor = new pc.Color(i1261[3], i1261[4], i1261[5], i1261[6])
  i1260.GameBGColor = new pc.Color(i1261[7], i1261[8], i1261[9], i1261[10])
  i1260.LevelTextColor = new pc.Color(i1261[11], i1261[12], i1261[13], i1261[14])
  i1260.TitleTextColor = new pc.Color(i1261[15], i1261[16], i1261[17], i1261[18])
  i1260.SubBGColor = new pc.Color(i1261[19], i1261[20], i1261[21], i1261[22])
  request.r(i1261[23], i1261[24], 0, i1260, 'Logo')
  i1260.LogoScale = i1261[25]
  request.r(i1261[26], i1261[27], 0, i1260, 'tryAgain')
  var i1263 = i1261[28]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 2) {
  request.r(i1263[i + 0], i1263[i + 1], 2, i1262, '')
  }
  i1260.logoImages = i1262
  request.r(i1261[29], i1261[30], 0, i1260, 'time')
  request.r(i1261[31], i1261[32], 0, i1260, 'BGImage')
  request.r(i1261[33], i1261[34], 0, i1260, 'GameBGImage')
  request.r(i1261[35], i1261[36], 0, i1260, 'levelText')
  request.r(i1261[37], i1261[38], 0, i1260, 'titleText')
  request.r(i1261[39], i1261[40], 0, i1260, 'subBG')
  request.r(i1261[41], i1261[42], 0, i1260, 'endCard')
  var i1265 = i1261[43]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1265.length; i += 2) {
  request.r(i1265[i + 0], i1265[i + 1], 1, i1264, '')
  }
  i1260.CTA = i1264
  i1260.count = i1261[44]
  i1260.complete = !!i1261[45]
  return i1260
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1270 = root || request.c( 'LayoutController' )
  var i1271 = data
  request.r(i1271[0], i1271[1], 0, i1270, 'CTA')
  i1270.hide = !!i1271[2]
  return i1270
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1272 = root || request.c( 'AudioController' )
  var i1273 = data
  request.r(i1273[0], i1273[1], 0, i1272, 'BGM')
  request.r(i1273[2], i1273[3], 0, i1272, 'musicSource')
  request.r(i1273[4], i1273[5], 0, i1272, 'SFXPool')
  return i1272
}

Deserializers["GameController"] = function (request, data, root) {
  var i1274 = root || request.c( 'GameController' )
  var i1275 = data
  i1274.OnEnd = request.d('System.Action', i1275[0], i1274.OnEnd)
  i1274.OnComplete = request.d('System.Action', i1275[1], i1274.OnComplete)
  i1274.OnRetry = request.d('System.Action', i1275[2], i1274.OnRetry)
  var i1277 = i1275[3]
  var i1276 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i1277.length; i += 2) {
  request.r(i1277[i + 0], i1277[i + 1], 1, i1276, '')
  }
  i1274.skeletons = i1276
  request.r(i1275[4], i1275[5], 0, i1274, 'winScene')
  request.r(i1275[6], i1275[7], 0, i1274, 'failScene')
  request.r(i1275[8], i1275[9], 0, i1274, 'stepSound')
  i1274.complete = !!i1275[10]
  i1274.currentStep = i1275[11]
  i1274.maxStep = i1275[12]
  request.r(i1275[13], i1275[14], 0, i1274, 'normalStep')
  request.r(i1275[15], i1275[16], 0, i1274, 'lastStep')
  request.r(i1275[17], i1275[18], 0, i1274, 'currentStepText')
  request.r(i1275[19], i1275[20], 0, i1274, 'maxStepText')
  request.r(i1275[21], i1275[22], 0, i1274, 'slider')
  i1274.DelayComplete = i1275[23]
  i1274.hideSubtitles = !!i1275[24]
  i1274.subTime = i1275[25]
  i1274.startSub = i1275[26]
  var i1279 = i1275[27]
  var i1278 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.add(request.d('Sub', i1279[i + 0]));
  }
  i1274.subs = i1278
  request.r(i1275[28], i1275[29], 0, i1274, 'sub')
  request.r(i1275[30], i1275[31], 0, i1274, 'subText')
  return i1274
}

Deserializers["System.Action"] = function (request, data, root) {
  var i1280 = root || request.c( 'System.Action' )
  var i1281 = data
  return i1280
}

Deserializers["Sub"] = function (request, data, root) {
  var i1286 = root || request.c( 'Sub' )
  var i1287 = data
  request.r(i1287[0], i1287[1], 0, i1286, 'Item')
  i1286.Delay = i1287[2]
  i1286.SubText = i1287[3]
  return i1286
}

Deserializers["Level93Gameplay"] = function (request, data, root) {
  var i1288 = root || request.c( 'Level93Gameplay' )
  var i1289 = data
  request.r(i1289[0], i1289[1], 0, i1288, 'game')
  request.r(i1289[2], i1289[3], 0, i1288, 'artwork')
  request.r(i1289[4], i1289[5], 0, i1288, 'voice')
  request.r(i1289[6], i1289[7], 0, i1288, 'scratch')
  request.r(i1289[8], i1289[9], 0, i1288, 'question')
  request.r(i1289[10], i1289[11], 0, i1288, 'reply')
  request.r(i1289[12], i1289[13], 0, i1288, 'questionBubble')
  request.r(i1289[14], i1289[15], 0, i1288, 'replyBubble')
  request.r(i1289[16], i1289[17], 0, i1288, 'choices')
  var i1291 = i1289[18]
  var i1290 = []
  for(var i = 0; i < i1291.length; i += 2) {
  request.r(i1291[i + 0], i1291[i + 1], 2, i1290, '')
  }
  i1288.buttons = i1290
  request.r(i1289[19], i1289[20], 0, i1288, 'tutorialHand')
  var i1293 = i1289[21]
  var i1292 = []
  for(var i = 0; i < i1293.length; i += 2) {
  request.r(i1293[i + 0], i1293[i + 1], 2, i1292, '')
  }
  i1288.labels = i1292
  var i1295 = i1289[22]
  var i1294 = []
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.push( request.d('Level93Gameplay+Round', i1295[i + 0]) );
  }
  i1288.rounds = i1294
  request.r(i1289[23], i1289[24], 0, i1288, 'winVoice')
  request.r(i1289[25], i1289[26], 0, i1288, 'failVoice')
  return i1288
}

Deserializers["Level93Gameplay+Round"] = function (request, data, root) {
  var i1302 = root || request.c( 'Level93Gameplay+Round' )
  var i1303 = data
  i1302.question = i1303[0]
  request.r(i1303[1], i1303[2], 0, i1302, 'questionVoice')
  var i1305 = i1303[3]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( i1305[i + 0] );
  }
  i1302.answers = i1304
  var i1307 = i1303[4]
  var i1306 = []
  for(var i = 0; i < i1307.length; i += 2) {
  request.r(i1307[i + 0], i1307[i + 1], 2, i1306, '')
  }
  i1302.answerVoices = i1306
  i1302.correct = i1303[5]
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1311 = data
  i1310.ambientIntensity = i1311[0]
  i1310.reflectionIntensity = i1311[1]
  i1310.ambientMode = i1311[2]
  i1310.ambientLight = new pc.Color(i1311[3], i1311[4], i1311[5], i1311[6])
  i1310.ambientSkyColor = new pc.Color(i1311[7], i1311[8], i1311[9], i1311[10])
  i1310.ambientGroundColor = new pc.Color(i1311[11], i1311[12], i1311[13], i1311[14])
  i1310.ambientEquatorColor = new pc.Color(i1311[15], i1311[16], i1311[17], i1311[18])
  i1310.fogColor = new pc.Color(i1311[19], i1311[20], i1311[21], i1311[22])
  i1310.fogEndDistance = i1311[23]
  i1310.fogStartDistance = i1311[24]
  i1310.fogDensity = i1311[25]
  i1310.fog = !!i1311[26]
  request.r(i1311[27], i1311[28], 0, i1310, 'skybox')
  i1310.fogMode = i1311[29]
  var i1313 = i1311[30]
  var i1312 = []
  for(var i = 0; i < i1313.length; i += 1) {
    i1312.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1313[i + 0]) );
  }
  i1310.lightmaps = i1312
  i1310.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1311[31], i1310.lightProbes)
  i1310.lightmapsMode = i1311[32]
  i1310.mixedBakeMode = i1311[33]
  i1310.environmentLightingMode = i1311[34]
  i1310.ambientProbe = new pc.SphericalHarmonicsL2(i1311[35])
  request.r(i1311[36], i1311[37], 0, i1310, 'customReflection')
  request.r(i1311[38], i1311[39], 0, i1310, 'defaultReflection')
  i1310.defaultReflectionMode = i1311[40]
  i1310.defaultReflectionResolution = i1311[41]
  i1310.sunLightObjectId = i1311[42]
  i1310.pixelLightCount = i1311[43]
  i1310.defaultReflectionHDR = !!i1311[44]
  i1310.hasLightDataAsset = !!i1311[45]
  i1310.hasManualGenerate = !!i1311[46]
  return i1310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1316 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1317 = data
  request.r(i1317[0], i1317[1], 0, i1316, 'lightmapColor')
  request.r(i1317[2], i1317[3], 0, i1316, 'lightmapDirection')
  request.r(i1317[4], i1317[5], 0, i1316, 'shadowMask')
  return i1316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1318 = root || new UnityEngine.LightProbes()
  var i1319 = data
  return i1318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1327 = data
  var i1329 = i1327[0]
  var i1328 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1329[i + 0]));
  }
  i1326.ShaderCompilationErrors = i1328
  i1326.name = i1327[1]
  i1326.guid = i1327[2]
  var i1331 = i1327[3]
  var i1330 = []
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.push( i1331[i + 0] );
  }
  i1326.shaderDefinedKeywords = i1330
  var i1333 = i1327[4]
  var i1332 = []
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1333[i + 0]) );
  }
  i1326.passes = i1332
  var i1335 = i1327[5]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1335[i + 0]) );
  }
  i1326.usePasses = i1334
  var i1337 = i1327[6]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1337[i + 0]) );
  }
  i1326.defaultParameterValues = i1336
  request.r(i1327[7], i1327[8], 0, i1326, 'unityFallbackShader')
  i1326.readDepth = !!i1327[9]
  i1326.hasDepthOnlyPass = !!i1327[10]
  i1326.isCreatedByShaderGraph = !!i1327[11]
  i1326.disableBatching = !!i1327[12]
  i1326.compiled = !!i1327[13]
  return i1326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1341 = data
  i1340.shaderName = i1341[0]
  i1340.errorMessage = i1341[1]
  return i1340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1344 = root || new pc.UnityShaderPass()
  var i1345 = data
  i1344.id = i1345[0]
  i1344.subShaderIndex = i1345[1]
  i1344.name = i1345[2]
  i1344.passType = i1345[3]
  i1344.grabPassTextureName = i1345[4]
  i1344.usePass = !!i1345[5]
  i1344.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[6], i1344.zTest)
  i1344.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[7], i1344.zWrite)
  i1344.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[8], i1344.culling)
  i1344.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1345[9], i1344.blending)
  i1344.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1345[10], i1344.alphaBlending)
  i1344.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[11], i1344.colorWriteMask)
  i1344.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[12], i1344.offsetUnits)
  i1344.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[13], i1344.offsetFactor)
  i1344.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[14], i1344.stencilRef)
  i1344.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[15], i1344.stencilReadMask)
  i1344.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1345[16], i1344.stencilWriteMask)
  i1344.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1345[17], i1344.stencilOp)
  i1344.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1345[18], i1344.stencilOpFront)
  i1344.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1345[19], i1344.stencilOpBack)
  var i1347 = i1345[20]
  var i1346 = []
  for(var i = 0; i < i1347.length; i += 1) {
    i1346.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1347[i + 0]) );
  }
  i1344.tags = i1346
  var i1349 = i1345[21]
  var i1348 = []
  for(var i = 0; i < i1349.length; i += 1) {
    i1348.push( i1349[i + 0] );
  }
  i1344.passDefinedKeywords = i1348
  var i1351 = i1345[22]
  var i1350 = []
  for(var i = 0; i < i1351.length; i += 1) {
    i1350.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1351[i + 0]) );
  }
  i1344.passDefinedKeywordGroups = i1350
  var i1353 = i1345[23]
  var i1352 = []
  for(var i = 0; i < i1353.length; i += 1) {
    i1352.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1353[i + 0]) );
  }
  i1344.variants = i1352
  var i1355 = i1345[24]
  var i1354 = []
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1355[i + 0]) );
  }
  i1344.excludedVariants = i1354
  i1344.hasDepthReader = !!i1345[25]
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1357 = data
  i1356.val = i1357[0]
  i1356.name = i1357[1]
  return i1356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1359 = data
  i1358.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1359[0], i1358.src)
  i1358.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1359[1], i1358.dst)
  i1358.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1359[2], i1358.op)
  return i1358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1361 = data
  i1360.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1361[0], i1360.pass)
  i1360.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1361[1], i1360.fail)
  i1360.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1361[2], i1360.zFail)
  i1360.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1361[3], i1360.comp)
  return i1360
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1365 = data
  i1364.name = i1365[0]
  i1364.value = i1365[1]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1369 = data
  var i1371 = i1369[0]
  var i1370 = []
  for(var i = 0; i < i1371.length; i += 1) {
    i1370.push( i1371[i + 0] );
  }
  i1368.keywords = i1370
  i1368.hasDiscard = !!i1369[1]
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1375 = data
  i1374.passId = i1375[0]
  i1374.subShaderIndex = i1375[1]
  var i1377 = i1375[2]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( i1377[i + 0] );
  }
  i1374.keywords = i1376
  i1374.vertexProgram = i1375[3]
  i1374.fragmentProgram = i1375[4]
  i1374.exportedForWebGl2 = !!i1375[5]
  i1374.readDepth = !!i1375[6]
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1381 = data
  request.r(i1381[0], i1381[1], 0, i1380, 'shader')
  i1380.pass = i1381[2]
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1385 = data
  i1384.name = i1385[0]
  i1384.type = i1385[1]
  i1384.value = new pc.Vec4( i1385[2], i1385[3], i1385[4], i1385[5] )
  i1384.textureValue = i1385[6]
  i1384.shaderPropertyFlag = i1385[7]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1387 = data
  i1386.name = i1387[0]
  request.r(i1387[1], i1387[2], 0, i1386, 'texture')
  i1386.aabb = i1387[3]
  i1386.vertices = i1387[4]
  i1386.triangles = i1387[5]
  i1386.textureRect = UnityEngine.Rect.MinMaxRect(i1387[6], i1387[7], i1387[8], i1387[9])
  i1386.packedRect = UnityEngine.Rect.MinMaxRect(i1387[10], i1387[11], i1387[12], i1387[13])
  i1386.border = new pc.Vec4( i1387[14], i1387[15], i1387[16], i1387[17] )
  i1386.transparency = i1387[18]
  i1386.bounds = i1387[19]
  i1386.pixelsPerUnit = i1387[20]
  i1386.textureWidth = i1387[21]
  i1386.textureHeight = i1387[22]
  i1386.nativeSize = new pc.Vec2( i1387[23], i1387[24] )
  i1386.pivot = new pc.Vec2( i1387[25], i1387[26] )
  i1386.textureRectOffset = new pc.Vec2( i1387[27], i1387[28] )
  return i1386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1389 = data
  i1388.name = i1389[0]
  return i1388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1391 = data
  i1390.name = i1391[0]
  i1390.ascent = i1391[1]
  i1390.originalLineHeight = i1391[2]
  i1390.fontSize = i1391[3]
  var i1393 = i1391[4]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1393[i + 0]) );
  }
  i1390.characterInfo = i1392
  request.r(i1391[5], i1391[6], 0, i1390, 'texture')
  i1390.originalFontSize = i1391[7]
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1397 = data
  i1396.index = i1397[0]
  i1396.advance = i1397[1]
  i1396.bearing = i1397[2]
  i1396.glyphWidth = i1397[3]
  i1396.glyphHeight = i1397[4]
  i1396.minX = i1397[5]
  i1396.maxX = i1397[6]
  i1396.minY = i1397[7]
  i1396.maxY = i1397[8]
  i1396.uvBottomLeftX = i1397[9]
  i1396.uvBottomLeftY = i1397[10]
  i1396.uvBottomRightX = i1397[11]
  i1396.uvBottomRightY = i1397[12]
  i1396.uvTopLeftX = i1397[13]
  i1396.uvTopLeftY = i1397[14]
  i1396.uvTopRightX = i1397[15]
  i1396.uvTopRightY = i1397[16]
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1399 = data
  i1398.name = i1399[0]
  i1398.bytes64 = i1399[1]
  i1398.data = i1399[2]
  return i1398
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1400 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1401 = data
  var i1403 = i1401[0]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 2) {
  request.r(i1403[i + 0], i1403[i + 1], 2, i1402, '')
  }
  i1400.atlasAssets = i1402
  i1400.scale = i1401[1]
  request.r(i1401[2], i1401[3], 0, i1400, 'skeletonJSON')
  i1400.isUpgradingBlendModeMaterials = !!i1401[4]
  i1400.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1401[5], i1400.blendModeMaterials)
  var i1405 = i1401[6]
  var i1404 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1405.length; i += 2) {
  request.r(i1405[i + 0], i1405[i + 1], 1, i1404, '')
  }
  i1400.skeletonDataModifiers = i1404
  var i1407 = i1401[7]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( i1407[i + 0] );
  }
  i1400.fromAnimation = i1406
  var i1409 = i1401[8]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( i1409[i + 0] );
  }
  i1400.toAnimation = i1408
  i1400.duration = i1401[9]
  i1400.defaultMix = i1401[10]
  request.r(i1401[11], i1401[12], 0, i1400, 'controller')
  return i1400
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1412 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1413 = data
  i1412.applyAdditiveMaterial = !!i1413[0]
  var i1415 = i1413[1]
  var i1414 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1415[i + 0]));
  }
  i1412.additiveMaterials = i1414
  var i1417 = i1413[2]
  var i1416 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1417.length; i += 1) {
    i1416.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1417[i + 0]));
  }
  i1412.multiplyMaterials = i1416
  var i1419 = i1413[3]
  var i1418 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1419[i + 0]));
  }
  i1412.screenMaterials = i1418
  i1412.requiresBlendModeMaterials = !!i1413[4]
  return i1412
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1422 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1423 = data
  i1422.pageName = i1423[0]
  request.r(i1423[1], i1423[2], 0, i1422, 'material')
  return i1422
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1426 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1427 = data
  request.r(i1427[0], i1427[1], 0, i1426, 'atlasFile')
  var i1429 = i1427[2]
  var i1428 = []
  for(var i = 0; i < i1429.length; i += 2) {
  request.r(i1429[i + 0], i1429[i + 1], 2, i1428, '')
  }
  i1426.materials = i1428
  i1426.textureLoadingMode = i1427[3]
  request.r(i1427[4], i1427[5], 0, i1426, 'onDemandTextureLoader')
  return i1426
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1432 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1433 = data
  i1432.useSafeMode = !!i1433[0]
  i1432.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1433[1], i1432.safeModeOptions)
  i1432.timeScale = i1433[2]
  i1432.unscaledTimeScale = i1433[3]
  i1432.useSmoothDeltaTime = !!i1433[4]
  i1432.maxSmoothUnscaledTime = i1433[5]
  i1432.rewindCallbackMode = i1433[6]
  i1432.showUnityEditorReport = !!i1433[7]
  i1432.logBehaviour = i1433[8]
  i1432.drawGizmos = !!i1433[9]
  i1432.defaultRecyclable = !!i1433[10]
  i1432.defaultAutoPlay = i1433[11]
  i1432.defaultUpdateType = i1433[12]
  i1432.defaultTimeScaleIndependent = !!i1433[13]
  i1432.defaultEaseType = i1433[14]
  i1432.defaultEaseOvershootOrAmplitude = i1433[15]
  i1432.defaultEasePeriod = i1433[16]
  i1432.defaultAutoKill = !!i1433[17]
  i1432.defaultLoopType = i1433[18]
  i1432.debugMode = !!i1433[19]
  i1432.debugStoreTargetId = !!i1433[20]
  i1432.showPreviewPanel = !!i1433[21]
  i1432.storeSettingsLocation = i1433[22]
  i1432.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1433[23], i1432.modules)
  i1432.createASMDEF = !!i1433[24]
  i1432.showPlayingTweens = !!i1433[25]
  i1432.showPausedTweens = !!i1433[26]
  return i1432
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1434 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1435 = data
  i1434.logBehaviour = i1435[0]
  i1434.nestedTweenFailureBehaviour = i1435[1]
  return i1434
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1436 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1437 = data
  i1436.showPanel = !!i1437[0]
  i1436.audioEnabled = !!i1437[1]
  i1436.physicsEnabled = !!i1437[2]
  i1436.physics2DEnabled = !!i1437[3]
  i1436.spriteEnabled = !!i1437[4]
  i1436.uiEnabled = !!i1437[5]
  i1436.textMeshProEnabled = !!i1437[6]
  i1436.tk2DEnabled = !!i1437[7]
  i1436.deAudioEnabled = !!i1437[8]
  i1436.deUnityExtendedEnabled = !!i1437[9]
  i1436.epoOutlineEnabled = !!i1437[10]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1439 = data
  var i1441 = i1439[0]
  var i1440 = []
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1441[i + 0]) );
  }
  i1438.files = i1440
  i1438.componentToPrefabIds = i1439[1]
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1445 = data
  i1444.path = i1445[0]
  request.r(i1445[1], i1445[2], 0, i1444, 'unityObject')
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1447 = data
  var i1449 = i1447[0]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1449[i + 0]) );
  }
  i1446.scriptsExecutionOrder = i1448
  var i1451 = i1447[1]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1451[i + 0]) );
  }
  i1446.sortingLayers = i1450
  var i1453 = i1447[2]
  var i1452 = []
  for(var i = 0; i < i1453.length; i += 1) {
    i1452.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1453[i + 0]) );
  }
  i1446.cullingLayers = i1452
  i1446.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1447[3], i1446.timeSettings)
  i1446.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1447[4], i1446.physicsSettings)
  i1446.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1447[5], i1446.physics2DSettings)
  i1446.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1447[6], i1446.qualitySettings)
  i1446.enableRealtimeShadows = !!i1447[7]
  i1446.enableAutoInstancing = !!i1447[8]
  i1446.enableStaticBatching = !!i1447[9]
  i1446.enableDynamicBatching = !!i1447[10]
  i1446.usePreservativeDynamicBatching = !!i1447[11]
  i1446.lightmapEncodingQuality = i1447[12]
  i1446.desiredColorSpace = i1447[13]
  var i1455 = i1447[14]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( i1455[i + 0] );
  }
  i1446.allTags = i1454
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1459 = data
  i1458.name = i1459[0]
  i1458.value = i1459[1]
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1463 = data
  i1462.id = i1463[0]
  i1462.name = i1463[1]
  i1462.value = i1463[2]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1467 = data
  i1466.id = i1467[0]
  i1466.name = i1467[1]
  return i1466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1469 = data
  i1468.fixedDeltaTime = i1469[0]
  i1468.maximumDeltaTime = i1469[1]
  i1468.timeScale = i1469[2]
  i1468.maximumParticleTimestep = i1469[3]
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1471 = data
  i1470.gravity = new pc.Vec3( i1471[0], i1471[1], i1471[2] )
  i1470.defaultSolverIterations = i1471[3]
  i1470.bounceThreshold = i1471[4]
  i1470.autoSyncTransforms = !!i1471[5]
  i1470.autoSimulation = !!i1471[6]
  var i1473 = i1471[7]
  var i1472 = []
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1473[i + 0]) );
  }
  i1470.collisionMatrix = i1472
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1477 = data
  i1476.enabled = !!i1477[0]
  i1476.layerId = i1477[1]
  i1476.otherLayerId = i1477[2]
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1479 = data
  request.r(i1479[0], i1479[1], 0, i1478, 'material')
  i1478.gravity = new pc.Vec2( i1479[2], i1479[3] )
  i1478.positionIterations = i1479[4]
  i1478.velocityIterations = i1479[5]
  i1478.velocityThreshold = i1479[6]
  i1478.maxLinearCorrection = i1479[7]
  i1478.maxAngularCorrection = i1479[8]
  i1478.maxTranslationSpeed = i1479[9]
  i1478.maxRotationSpeed = i1479[10]
  i1478.baumgarteScale = i1479[11]
  i1478.baumgarteTOIScale = i1479[12]
  i1478.timeToSleep = i1479[13]
  i1478.linearSleepTolerance = i1479[14]
  i1478.angularSleepTolerance = i1479[15]
  i1478.defaultContactOffset = i1479[16]
  i1478.autoSimulation = !!i1479[17]
  i1478.queriesHitTriggers = !!i1479[18]
  i1478.queriesStartInColliders = !!i1479[19]
  i1478.callbacksOnDisable = !!i1479[20]
  i1478.reuseCollisionCallbacks = !!i1479[21]
  i1478.autoSyncTransforms = !!i1479[22]
  var i1481 = i1479[23]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1481[i + 0]) );
  }
  i1478.collisionMatrix = i1480
  return i1478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1485 = data
  i1484.enabled = !!i1485[0]
  i1484.layerId = i1485[1]
  i1484.otherLayerId = i1485[2]
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1487 = data
  var i1489 = i1487[0]
  var i1488 = []
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1489[i + 0]) );
  }
  i1486.qualityLevels = i1488
  var i1491 = i1487[1]
  var i1490 = []
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.push( i1491[i + 0] );
  }
  i1486.names = i1490
  i1486.shadows = i1487[2]
  i1486.anisotropicFiltering = i1487[3]
  i1486.antiAliasing = i1487[4]
  i1486.lodBias = i1487[5]
  i1486.shadowCascades = i1487[6]
  i1486.shadowDistance = i1487[7]
  i1486.shadowmaskMode = i1487[8]
  i1486.shadowProjection = i1487[9]
  i1486.shadowResolution = i1487[10]
  i1486.softParticles = !!i1487[11]
  i1486.softVegetation = !!i1487[12]
  i1486.activeColorSpace = i1487[13]
  i1486.desiredColorSpace = i1487[14]
  i1486.masterTextureLimit = i1487[15]
  i1486.maxQueuedFrames = i1487[16]
  i1486.particleRaycastBudget = i1487[17]
  i1486.pixelLightCount = i1487[18]
  i1486.realtimeReflectionProbes = !!i1487[19]
  i1486.shadowCascade2Split = i1487[20]
  i1486.shadowCascade4Split = new pc.Vec3( i1487[21], i1487[22], i1487[23] )
  i1486.streamingMipmapsActive = !!i1487[24]
  i1486.vSyncCount = i1487[25]
  i1486.asyncUploadBufferSize = i1487[26]
  i1486.asyncUploadTimeSlice = i1487[27]
  i1486.billboardsFaceCameraPosition = !!i1487[28]
  i1486.shadowNearPlaneOffset = i1487[29]
  i1486.streamingMipmapsMemoryBudget = i1487[30]
  i1486.maximumLODLevel = i1487[31]
  i1486.streamingMipmapsAddAllCameras = !!i1487[32]
  i1486.streamingMipmapsMaxLevelReduction = i1487[33]
  i1486.streamingMipmapsRenderersPerFrame = i1487[34]
  i1486.resolutionScalingFixedDPIFactor = i1487[35]
  i1486.streamingMipmapsMaxFileIORequests = i1487[36]
  i1486.currentQualityLevel = i1487[37]
  return i1486
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1494 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1495 = data
  request.r(i1495[0], i1495[1], 0, i1494, 'm_ObjectArgument')
  i1494.m_ObjectArgumentAssemblyTypeName = i1495[2]
  i1494.m_IntArgument = i1495[3]
  i1494.m_FloatArgument = i1495[4]
  i1494.m_StringArgument = i1495[5]
  i1494.m_BoolArgument = !!i1495[6]
  return i1494
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"39":[40],"41":[40],"42":[40],"43":[40],"44":[40],"45":[40],"46":[47],"48":[2],"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[57],"59":[57],"60":[57],"61":[57],"62":[57],"63":[57],"64":[57],"65":[57],"66":[57],"67":[57],"68":[57],"69":[57],"70":[2],"71":[72],"73":[74],"75":[74],"8":[7],"76":[18],"22":[7],"77":[78],"79":[7],"20":[11,7],"80":[72],"18":[11,7],"81":[82,72],"83":[72,84],"85":[72],"86":[50],"87":[57],"88":[78],"89":[90],"91":[92],"93":[2],"94":[95],"96":[7],"97":[11,7],"98":[72],"99":[11,7],"100":[7],"101":[7],"102":[72,7],"103":[7,11],"104":[105],"106":[105],"107":[105],"108":[7],"109":[7],"10":[8],"12":[11,7],"110":[7],"9":[8],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"17":[7],"118":[7],"27":[11,7],"119":[7],"120":[7],"121":[7],"16":[7],"13":[11,7],"122":[7],"123":[5],"124":[5],"6":[5],"125":[5],"126":[2],"127":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.UI.Button","Level93Scratch","UnityEngine.AudioClip","UnityEngine.AudioSource","UnityEngine.MonoBehaviour","DG.Tweening.DOTweenAnimation","UnityEngine.UI.RawImage","LunaController","LayoutController","UnityEngine.GameObject","AudioController","UnityEngine.Transform","GameController","Level93Gameplay","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","UnityEngine.Material","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/02/2026 07:10:10";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BTNS_V06_NgocBTU";

Deserializers.lunaAppID = "43267";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1880";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4366";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "817bfe09-7cc8-465b-b3cb-3f33ef6976ea";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

