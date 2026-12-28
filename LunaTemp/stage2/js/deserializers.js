var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1140 = root || request.c( 'UnityEngine.JointSpring' )
  var i1141 = data
  i1140.spring = i1141[0]
  i1140.damper = i1141[1]
  i1140.targetPosition = i1141[2]
  return i1140
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.JointMotor' )
  var i1143 = data
  i1142.m_TargetVelocity = i1143[0]
  i1142.m_Force = i1143[1]
  i1142.m_FreeSpin = i1143[2]
  return i1142
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1144 = root || request.c( 'UnityEngine.JointLimits' )
  var i1145 = data
  i1144.m_Min = i1145[0]
  i1144.m_Max = i1145[1]
  i1144.m_Bounciness = i1145[2]
  i1144.m_BounceMinVelocity = i1145[3]
  i1144.m_ContactDistance = i1145[4]
  i1144.minBounce = i1145[5]
  i1144.maxBounce = i1145[6]
  return i1144
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1146 = root || request.c( 'UnityEngine.JointDrive' )
  var i1147 = data
  i1146.m_PositionSpring = i1147[0]
  i1146.m_PositionDamper = i1147[1]
  i1146.m_MaximumForce = i1147[2]
  i1146.m_UseAcceleration = i1147[3]
  return i1146
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1148 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1149 = data
  i1148.m_Spring = i1149[0]
  i1148.m_Damper = i1149[1]
  return i1148
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1150 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1151 = data
  i1150.m_Limit = i1151[0]
  i1150.m_Bounciness = i1151[1]
  i1150.m_ContactDistance = i1151[2]
  return i1150
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1152 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1153 = data
  i1152.m_ExtremumSlip = i1153[0]
  i1152.m_ExtremumValue = i1153[1]
  i1152.m_AsymptoteSlip = i1153[2]
  i1152.m_AsymptoteValue = i1153[3]
  i1152.m_Stiffness = i1153[4]
  return i1152
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1154 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1155 = data
  i1154.m_LowerAngle = i1155[0]
  i1154.m_UpperAngle = i1155[1]
  return i1154
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1156 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1157 = data
  i1156.m_MotorSpeed = i1157[0]
  i1156.m_MaximumMotorTorque = i1157[1]
  return i1156
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1158 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1159 = data
  i1158.m_DampingRatio = i1159[0]
  i1158.m_Frequency = i1159[1]
  i1158.m_Angle = i1159[2]
  return i1158
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1160 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1161 = data
  i1160.m_LowerTranslation = i1161[0]
  i1160.m_UpperTranslation = i1161[1]
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1163 = data
  i1162.name = i1163[0]
  i1162.width = i1163[1]
  i1162.height = i1163[2]
  i1162.mipmapCount = i1163[3]
  i1162.anisoLevel = i1163[4]
  i1162.filterMode = i1163[5]
  i1162.hdr = !!i1163[6]
  i1162.format = i1163[7]
  i1162.wrapMode = i1163[8]
  i1162.alphaIsTransparency = !!i1163[9]
  i1162.alphaSource = i1163[10]
  i1162.graphicsFormat = i1163[11]
  i1162.sRGBTexture = !!i1163[12]
  i1162.desiredColorSpace = i1163[13]
  i1162.wrapU = i1163[14]
  i1162.wrapV = i1163[15]
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1164 = root || new pc.UnityMaterial()
  var i1165 = data
  i1164.name = i1165[0]
  request.r(i1165[1], i1165[2], 0, i1164, 'shader')
  i1164.renderQueue = i1165[3]
  i1164.enableInstancing = !!i1165[4]
  var i1167 = i1165[5]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1167[i + 0]) );
  }
  i1164.floatParameters = i1166
  var i1169 = i1165[6]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1169[i + 0]) );
  }
  i1164.colorParameters = i1168
  var i1171 = i1165[7]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 1) {
    i1170.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1171[i + 0]) );
  }
  i1164.vectorParameters = i1170
  var i1173 = i1165[8]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1173[i + 0]) );
  }
  i1164.textureParameters = i1172
  var i1175 = i1165[9]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1175[i + 0]) );
  }
  i1164.materialFlags = i1174
  return i1164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1179 = data
  i1178.name = i1179[0]
  i1178.value = i1179[1]
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1183 = data
  i1182.name = i1183[0]
  i1182.value = new pc.Color(i1183[1], i1183[2], i1183[3], i1183[4])
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1187 = data
  i1186.name = i1187[0]
  i1186.value = new pc.Vec4( i1187[1], i1187[2], i1187[3], i1187[4] )
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1191 = data
  i1190.name = i1191[0]
  request.r(i1191[1], i1191[2], 0, i1190, 'value')
  return i1190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1195 = data
  i1194.name = i1195[0]
  i1194.enabled = !!i1195[1]
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1197 = data
  i1196.name = i1197[0]
  i1196.index = i1197[1]
  i1196.startup = !!i1197[2]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1199 = data
  i1198.aspect = i1199[0]
  i1198.orthographic = !!i1199[1]
  i1198.orthographicSize = i1199[2]
  i1198.backgroundColor = new pc.Color(i1199[3], i1199[4], i1199[5], i1199[6])
  i1198.nearClipPlane = i1199[7]
  i1198.farClipPlane = i1199[8]
  i1198.fieldOfView = i1199[9]
  i1198.depth = i1199[10]
  i1198.clearFlags = i1199[11]
  i1198.cullingMask = i1199[12]
  i1198.rect = i1199[13]
  request.r(i1199[14], i1199[15], 0, i1198, 'targetTexture')
  i1198.usePhysicalProperties = !!i1199[16]
  i1198.focalLength = i1199[17]
  i1198.sensorSize = new pc.Vec2( i1199[18], i1199[19] )
  i1198.lensShift = new pc.Vec2( i1199[20], i1199[21] )
  i1198.gateFit = i1199[22]
  i1198.commandBufferCount = i1199[23]
  i1198.cameraType = i1199[24]
  i1198.enabled = !!i1199[25]
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1201 = data
  i1200.name = i1201[0]
  i1200.tagId = i1201[1]
  i1200.enabled = !!i1201[2]
  i1200.isStatic = !!i1201[3]
  i1200.layer = i1201[4]
  return i1200
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1202 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1203 = data
  request.r(i1203[0], i1203[1], 0, i1202, 'm_FirstSelected')
  i1202.m_sendNavigationEvents = !!i1203[2]
  i1202.m_DragThreshold = i1203[3]
  return i1202
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1204 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1205 = data
  i1204.m_HorizontalAxis = i1205[0]
  i1204.m_VerticalAxis = i1205[1]
  i1204.m_SubmitButton = i1205[2]
  i1204.m_CancelButton = i1205[3]
  i1204.m_InputActionsPerSecond = i1205[4]
  i1204.m_RepeatDelay = i1205[5]
  i1204.m_ForceModuleActive = !!i1205[6]
  i1204.m_SendPointerHoverToParent = !!i1205[7]
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1207 = data
  i1206.pivot = new pc.Vec2( i1207[0], i1207[1] )
  i1206.anchorMin = new pc.Vec2( i1207[2], i1207[3] )
  i1206.anchorMax = new pc.Vec2( i1207[4], i1207[5] )
  i1206.sizeDelta = new pc.Vec2( i1207[6], i1207[7] )
  i1206.anchoredPosition3D = new pc.Vec3( i1207[8], i1207[9], i1207[10] )
  i1206.rotation = new pc.Quat(i1207[11], i1207[12], i1207[13], i1207[14])
  i1206.scale = new pc.Vec3( i1207[15], i1207[16], i1207[17] )
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1209 = data
  i1208.planeDistance = i1209[0]
  i1208.referencePixelsPerUnit = i1209[1]
  i1208.isFallbackOverlay = !!i1209[2]
  i1208.renderMode = i1209[3]
  i1208.renderOrder = i1209[4]
  i1208.sortingLayerName = i1209[5]
  i1208.sortingOrder = i1209[6]
  i1208.scaleFactor = i1209[7]
  request.r(i1209[8], i1209[9], 0, i1208, 'worldCamera')
  i1208.overrideSorting = !!i1209[10]
  i1208.pixelPerfect = !!i1209[11]
  i1208.targetDisplay = i1209[12]
  i1208.overridePixelPerfect = !!i1209[13]
  i1208.enabled = !!i1209[14]
  return i1208
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1210 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1211 = data
  i1210.m_UiScaleMode = i1211[0]
  i1210.m_ReferencePixelsPerUnit = i1211[1]
  i1210.m_ScaleFactor = i1211[2]
  i1210.m_ReferenceResolution = new pc.Vec2( i1211[3], i1211[4] )
  i1210.m_ScreenMatchMode = i1211[5]
  i1210.m_MatchWidthOrHeight = i1211[6]
  i1210.m_PhysicalUnit = i1211[7]
  i1210.m_FallbackScreenDPI = i1211[8]
  i1210.m_DefaultSpriteDPI = i1211[9]
  i1210.m_DynamicPixelsPerUnit = i1211[10]
  i1210.m_PresetInfoIsWorld = !!i1211[11]
  return i1210
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1212 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1213 = data
  i1212.m_IgnoreReversedGraphics = !!i1213[0]
  i1212.m_BlockingObjects = i1213[1]
  i1212.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1213[2] )
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1215 = data
  i1214.cullTransparentMesh = !!i1215[0]
  return i1214
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1216 = root || request.c( 'UnityEngine.UI.Image' )
  var i1217 = data
  request.r(i1217[0], i1217[1], 0, i1216, 'm_Sprite')
  i1216.m_Type = i1217[2]
  i1216.m_PreserveAspect = !!i1217[3]
  i1216.m_FillCenter = !!i1217[4]
  i1216.m_FillMethod = i1217[5]
  i1216.m_FillAmount = i1217[6]
  i1216.m_FillClockwise = !!i1217[7]
  i1216.m_FillOrigin = i1217[8]
  i1216.m_UseSpriteMesh = !!i1217[9]
  i1216.m_PixelsPerUnitMultiplier = i1217[10]
  request.r(i1217[11], i1217[12], 0, i1216, 'm_Material')
  i1216.m_Maskable = !!i1217[13]
  i1216.m_Color = new pc.Color(i1217[14], i1217[15], i1217[16], i1217[17])
  i1216.m_RaycastTarget = !!i1217[18]
  i1216.m_RaycastPadding = new pc.Vec4( i1217[19], i1217[20], i1217[21], i1217[22] )
  return i1216
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1218 = root || request.c( 'UnityEngine.UI.Text' )
  var i1219 = data
  i1218.m_FontData = request.d('UnityEngine.UI.FontData', i1219[0], i1218.m_FontData)
  i1218.m_Text = i1219[1]
  request.r(i1219[2], i1219[3], 0, i1218, 'm_Material')
  i1218.m_Maskable = !!i1219[4]
  i1218.m_Color = new pc.Color(i1219[5], i1219[6], i1219[7], i1219[8])
  i1218.m_RaycastTarget = !!i1219[9]
  i1218.m_RaycastPadding = new pc.Vec4( i1219[10], i1219[11], i1219[12], i1219[13] )
  return i1218
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1220 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1221 = data
  request.r(i1221[0], i1221[1], 0, i1220, 'm_Font')
  i1220.m_FontSize = i1221[2]
  i1220.m_FontStyle = i1221[3]
  i1220.m_BestFit = !!i1221[4]
  i1220.m_MinSize = i1221[5]
  i1220.m_MaxSize = i1221[6]
  i1220.m_Alignment = i1221[7]
  i1220.m_AlignByGeometry = !!i1221[8]
  i1220.m_RichText = !!i1221[9]
  i1220.m_HorizontalOverflow = i1221[10]
  i1220.m_VerticalOverflow = i1221[11]
  i1220.m_LineSpacing = i1221[12]
  return i1220
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1222 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1223 = data
  request.r(i1223[0], i1223[1], 0, i1222, 'm_FillRect')
  request.r(i1223[2], i1223[3], 0, i1222, 'm_HandleRect')
  i1222.m_Direction = i1223[4]
  i1222.m_MinValue = i1223[5]
  i1222.m_MaxValue = i1223[6]
  i1222.m_WholeNumbers = !!i1223[7]
  i1222.m_Value = i1223[8]
  i1222.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1223[9], i1222.m_OnValueChanged)
  i1222.m_Navigation = request.d('UnityEngine.UI.Navigation', i1223[10], i1222.m_Navigation)
  i1222.m_Transition = i1223[11]
  i1222.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1223[12], i1222.m_Colors)
  i1222.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1223[13], i1222.m_SpriteState)
  i1222.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1223[14], i1222.m_AnimationTriggers)
  i1222.m_Interactable = !!i1223[15]
  request.r(i1223[16], i1223[17], 0, i1222, 'm_TargetGraphic')
  return i1222
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1224 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1225 = data
  i1224.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1225[0], i1224.m_PersistentCalls)
  return i1224
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1226 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1227 = data
  var i1229 = i1227[0]
  var i1228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.add(request.d('UnityEngine.Events.PersistentCall', i1229[i + 0]));
  }
  i1226.m_Calls = i1228
  return i1226
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1232 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1233 = data
  request.r(i1233[0], i1233[1], 0, i1232, 'm_Target')
  i1232.m_TargetAssemblyTypeName = i1233[2]
  i1232.m_MethodName = i1233[3]
  i1232.m_Mode = i1233[4]
  i1232.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1233[5], i1232.m_Arguments)
  i1232.m_CallState = i1233[6]
  return i1232
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1234 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1235 = data
  i1234.m_Mode = i1235[0]
  i1234.m_WrapAround = !!i1235[1]
  request.r(i1235[2], i1235[3], 0, i1234, 'm_SelectOnUp')
  request.r(i1235[4], i1235[5], 0, i1234, 'm_SelectOnDown')
  request.r(i1235[6], i1235[7], 0, i1234, 'm_SelectOnLeft')
  request.r(i1235[8], i1235[9], 0, i1234, 'm_SelectOnRight')
  return i1234
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1236 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1237 = data
  i1236.m_NormalColor = new pc.Color(i1237[0], i1237[1], i1237[2], i1237[3])
  i1236.m_HighlightedColor = new pc.Color(i1237[4], i1237[5], i1237[6], i1237[7])
  i1236.m_PressedColor = new pc.Color(i1237[8], i1237[9], i1237[10], i1237[11])
  i1236.m_SelectedColor = new pc.Color(i1237[12], i1237[13], i1237[14], i1237[15])
  i1236.m_DisabledColor = new pc.Color(i1237[16], i1237[17], i1237[18], i1237[19])
  i1236.m_ColorMultiplier = i1237[20]
  i1236.m_FadeDuration = i1237[21]
  return i1236
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1238 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1239 = data
  request.r(i1239[0], i1239[1], 0, i1238, 'm_HighlightedSprite')
  request.r(i1239[2], i1239[3], 0, i1238, 'm_PressedSprite')
  request.r(i1239[4], i1239[5], 0, i1238, 'm_SelectedSprite')
  request.r(i1239[6], i1239[7], 0, i1238, 'm_DisabledSprite')
  return i1238
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1241 = data
  i1240.m_NormalTrigger = i1241[0]
  i1240.m_HighlightedTrigger = i1241[1]
  i1240.m_PressedTrigger = i1241[2]
  i1240.m_SelectedTrigger = i1241[3]
  i1240.m_DisabledTrigger = i1241[4]
  return i1240
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1242 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1243 = data
  i1242.m_ShowMaskGraphic = !!i1243[0]
  return i1242
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i1244 = root || request.c( 'DriveGameController' )
  var i1245 = data
  request.r(i1245[0], i1245[1], 0, i1244, 'LevelRoot')
  request.r(i1245[2], i1245[3], 0, i1244, 'DragLayer')
  var i1247 = i1245[4]
  var i1246 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i1247.length; i += 1) {
    i1246.add(request.d('DriveStep', i1247[i + 0]));
  }
  i1244.Steps = i1246
  i1244.ReturnTime = i1245[5]
  i1244.BaseSkin = i1245[6]
  i1244.StrictOrder = !!i1245[7]
  request.r(i1245[8], i1245[9], 0, i1244, 'CurrentStepText')
  request.r(i1245[10], i1245[11], 0, i1244, 'MaxStepText')
  request.r(i1245[12], i1245[13], 0, i1244, 'Slider')
  i1244.FillSliderByProgress = !!i1245[14]
  request.r(i1245[15], i1245[16], 0, i1244, 'WinFrame')
  request.r(i1245[17], i1245[18], 0, i1244, 'FailFrame')
  i1244.WinDelay = i1245[19]
  i1244.FailDelay = i1245[20]
  request.r(i1245[21], i1245[22], 0, i1244, 'HintButton')
  request.r(i1245[23], i1245[24], 0, i1244, 'HintCountText')
  i1244.HintCount = i1245[25]
  request.r(i1245[26], i1245[27], 0, i1244, 'Hand')
  i1244.TutorialStepIndex = i1245[28]
  request.r(i1245[29], i1245[30], 0, i1244, 'DefaultPickupSfx')
  i1244.ComicBlockTime = i1245[31]
  i1244.ComicChatDelays = i1245[32]
  i1244.ComicBgFade = i1245[33]
  i1244.ComicChatPop = i1245[34]
  i1244.ComicEndDelay = i1245[35]
  i1244.WinNoComicTime = i1245[36]
  return i1244
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i1250 = root || request.c( 'DriveStep' )
  var i1251 = data
  i1250.Name = i1251[0]
  i1250.IsTap = !!i1251[1]
  request.r(i1251[2], i1251[3], 0, i1250, 'Drag')
  request.r(i1251[4], i1251[5], 0, i1250, 'Target')
  i1250.LockTime = i1251[6]
  var i1253 = i1251[7]
  var i1252 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1253.length; i += 2) {
  request.r(i1253[i + 0], i1253[i + 1], 1, i1252, '')
  }
  i1250.ShowWhileDragging = i1252
  var i1255 = i1251[8]
  var i1254 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1255.length; i += 2) {
  request.r(i1255[i + 0], i1255[i + 1], 1, i1254, '')
  }
  i1250.HideWhileDragging = i1254
  var i1257 = i1251[9]
  var i1256 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.add(request.d('DriveToggle', i1257[i + 0]));
  }
  i1250.Toggles = i1256
  var i1259 = i1251[10]
  var i1258 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.add(request.d('DriveAnim', i1259[i + 0]));
  }
  i1250.Anims = i1258
  var i1261 = i1251[11]
  var i1260 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.add(request.d('DriveSkinPart', i1261[i + 0]));
  }
  i1250.SkinParts = i1260
  var i1263 = i1251[12]
  var i1262 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.add(request.d('DriveFade', i1263[i + 0]));
  }
  i1250.Fades = i1262
  var i1265 = i1251[13]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.add(request.d('DriveMove', i1265[i + 0]));
  }
  i1250.Moves = i1264
  var i1267 = i1251[14]
  var i1266 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.add(request.d('DriveSfx', i1267[i + 0]));
  }
  i1250.Sfx = i1266
  return i1250
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i1272 = root || request.c( 'DriveToggle' )
  var i1273 = data
  request.r(i1273[0], i1273[1], 0, i1272, 'Target')
  i1272.On = !!i1273[2]
  i1272.Delay = i1273[3]
  return i1272
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i1276 = root || request.c( 'DriveAnim' )
  var i1277 = data
  request.r(i1277[0], i1277[1], 0, i1276, 'Skeleton')
  i1276.Delay = i1277[2]
  i1276.Anim = i1277[3]
  i1276.Time = i1277[4]
  i1276.Then = i1277[5]
  i1276.ThenTime = i1277[6]
  i1276.Next = i1277[7]
  return i1276
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i1280 = root || request.c( 'DriveSkinPart' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'Skeleton')
  i1280.Part = i1281[2]
  i1280.Wear = !!i1281[3]
  i1280.Delay = i1281[4]
  return i1280
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i1284 = root || request.c( 'DriveFade' )
  var i1285 = data
  request.r(i1285[0], i1285[1], 0, i1284, 'Target')
  i1284.Delay = i1285[2]
  i1284.Duration = i1285[3]
  return i1284
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i1288 = root || request.c( 'DriveMove' )
  var i1289 = data
  request.r(i1289[0], i1289[1], 0, i1288, 'Target')
  i1288.Delay = i1289[2]
  i1288.To = new pc.Vec2( i1289[3], i1289[4] )
  i1288.Duration = i1289[5]
  i1288.Ease = i1289[6]
  return i1288
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i1292 = root || request.c( 'DriveSfx' )
  var i1293 = data
  request.r(i1293[0], i1293[1], 0, i1292, 'Clip')
  i1292.Delay = i1293[2]
  return i1292
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i1294 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i1295 = data
  i1294.m_Padding = new pc.Vec4( i1295[0], i1295[1], i1295[2], i1295[3] )
  i1294.m_Softness = new pc.Vec2( i1295[4], i1295[5] )
  return i1294
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1296 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1297 = data
  request.r(i1297[0], i1297[1], 0, i1296, 'skeletonDataAsset')
  request.r(i1297[2], i1297[3], 0, i1296, 'additiveMaterial')
  request.r(i1297[4], i1297[5], 0, i1296, 'multiplyMaterial')
  request.r(i1297[6], i1297[7], 0, i1296, 'screenMaterial')
  i1296.forceAdditiveMaterial = !!i1297[8]
  i1296.initialSkinName = i1297[9]
  i1296.initialFlipX = !!i1297[10]
  i1296.initialFlipY = !!i1297[11]
  i1296.startingAnimation = i1297[12]
  i1296.startingLoop = !!i1297[13]
  i1296.timeScale = i1297[14]
  i1296.freeze = !!i1297[15]
  i1296.layoutScaleMode = i1297[16]
  i1296.updateWhenInvisible = i1297[17]
  i1296.allowMultipleCanvasRenderers = !!i1297[18]
  var i1299 = i1297[19]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1299.length; i += 2) {
  request.r(i1299[i + 0], i1299[i + 1], 1, i1298, '')
  }
  i1296.canvasRenderers = i1298
  i1296.enableSeparatorSlots = !!i1297[20]
  i1296.updateSeparatorPartLocation = !!i1297[21]
  i1296.updateSeparatorPartScale = !!i1297[22]
  i1296.disableMeshAssignmentOnOverride = !!i1297[23]
  i1296.m_SkeletonColor = new pc.Color(i1297[24], i1297[25], i1297[26], i1297[27])
  i1296.referenceSize = new pc.Vec2( i1297[28], i1297[29] )
  i1296.pivotOffset = new pc.Vec2( i1297[30], i1297[31] )
  i1296.referenceScale = i1297[32]
  i1296.layoutScale = i1297[33]
  i1296.rectTransformSize = new pc.Vec2( i1297[34], i1297[35] )
  i1296.editReferenceRect = !!i1297[36]
  var i1301 = i1297[37]
  var i1300 = []
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.push( i1301[i + 0] );
  }
  i1296.separatorSlotNames = i1300
  var i1303 = i1297[38]
  var i1302 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1303.length; i += 2) {
  request.r(i1303[i + 0], i1303[i + 1], 1, i1302, '')
  }
  i1296.separatorParts = i1302
  i1296.physicsPositionInheritanceFactor = new pc.Vec2( i1297[39], i1297[40] )
  i1296.physicsRotationInheritanceFactor = i1297[41]
  request.r(i1297[42], i1297[43], 0, i1296, 'physicsMovementRelativeTo')
  i1296.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1297[44], i1296.meshGenerator)
  i1296.updateTiming = i1297[45]
  i1296.unscaledTime = !!i1297[46]
  request.r(i1297[47], i1297[48], 0, i1296, 'm_Material')
  i1296.m_Maskable = !!i1297[49]
  i1296.m_Color = new pc.Color(i1297[50], i1297[51], i1297[52], i1297[53])
  i1296.m_RaycastTarget = !!i1297[54]
  i1296.m_RaycastPadding = new pc.Vec4( i1297[55], i1297[56], i1297[57], i1297[58] )
  return i1296
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1310 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1311 = data
  i1310.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1311[0], i1310.settings)
  return i1310
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1312 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1313 = data
  i1312.useClipping = !!i1313[0]
  i1312.zSpacing = i1313[1]
  i1312.tintBlack = !!i1313[2]
  i1312.canvasGroupCompatible = !!i1313[3]
  i1312.pmaVertexColors = !!i1313[4]
  i1312.addNormals = !!i1313[5]
  i1312.calculateTangents = !!i1313[6]
  i1312.immutableTriangles = !!i1313[7]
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

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1318 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1319 = data
  i1318.targetIsSelf = !!i1319[0]
  request.r(i1319[1], i1319[2], 0, i1318, 'targetGO')
  i1318.tweenTargetIsTargetGO = !!i1319[3]
  i1318.delay = i1319[4]
  i1318.duration = i1319[5]
  i1318.easeType = i1319[6]
  i1318.easeCurve = new pc.AnimationCurve( { keys_flow: i1319[7] } )
  i1318.loopType = i1319[8]
  i1318.loops = i1319[9]
  i1318.id = i1319[10]
  i1318.isRelative = !!i1319[11]
  i1318.isFrom = !!i1319[12]
  i1318.isIndependentUpdate = !!i1319[13]
  i1318.autoKill = !!i1319[14]
  i1318.autoGenerate = !!i1319[15]
  i1318.isActive = !!i1319[16]
  i1318.isValid = !!i1319[17]
  request.r(i1319[18], i1319[19], 0, i1318, 'target')
  i1318.animationType = i1319[20]
  i1318.targetType = i1319[21]
  i1318.forcedTargetType = i1319[22]
  i1318.autoPlay = !!i1319[23]
  i1318.useTargetAsV3 = !!i1319[24]
  i1318.endValueFloat = i1319[25]
  i1318.endValueV3 = new pc.Vec3( i1319[26], i1319[27], i1319[28] )
  i1318.endValueV2 = new pc.Vec2( i1319[29], i1319[30] )
  i1318.endValueColor = new pc.Color(i1319[31], i1319[32], i1319[33], i1319[34])
  i1318.endValueString = i1319[35]
  i1318.endValueRect = UnityEngine.Rect.MinMaxRect(i1319[36], i1319[37], i1319[38], i1319[39])
  request.r(i1319[40], i1319[41], 0, i1318, 'endValueTransform')
  i1318.optionalBool0 = !!i1319[42]
  i1318.optionalBool1 = !!i1319[43]
  i1318.optionalFloat0 = i1319[44]
  i1318.optionalInt0 = i1319[45]
  i1318.optionalRotationMode = i1319[46]
  i1318.optionalScrambleMode = i1319[47]
  i1318.optionalShakeRandomnessMode = i1319[48]
  i1318.optionalString = i1319[49]
  i1318.updateType = i1319[50]
  i1318.isSpeedBased = !!i1319[51]
  i1318.hasOnStart = !!i1319[52]
  i1318.hasOnPlay = !!i1319[53]
  i1318.hasOnUpdate = !!i1319[54]
  i1318.hasOnStepComplete = !!i1319[55]
  i1318.hasOnComplete = !!i1319[56]
  i1318.hasOnTweenCreated = !!i1319[57]
  i1318.hasOnRewind = !!i1319[58]
  i1318.onStart = request.d('UnityEngine.Events.UnityEvent', i1319[59], i1318.onStart)
  i1318.onPlay = request.d('UnityEngine.Events.UnityEvent', i1319[60], i1318.onPlay)
  i1318.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1319[61], i1318.onUpdate)
  i1318.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1319[62], i1318.onStepComplete)
  i1318.onComplete = request.d('UnityEngine.Events.UnityEvent', i1319[63], i1318.onComplete)
  i1318.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1319[64], i1318.onTweenCreated)
  i1318.onRewind = request.d('UnityEngine.Events.UnityEvent', i1319[65], i1318.onRewind)
  return i1318
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1321 = data
  i1320.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1321[0], i1320.m_PersistentCalls)
  return i1320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1323 = data
  request.r(i1323[0], i1323[1], 0, i1322, 'clip')
  request.r(i1323[2], i1323[3], 0, i1322, 'outputAudioMixerGroup')
  i1322.playOnAwake = !!i1323[4]
  i1322.loop = !!i1323[5]
  i1322.time = i1323[6]
  i1322.volume = i1323[7]
  i1322.pitch = i1323[8]
  i1322.enabled = !!i1323[9]
  return i1322
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1324 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1325 = data
  request.r(i1325[0], i1325[1], 0, i1324, 'm_ObjectArgument')
  i1324.m_ObjectArgumentAssemblyTypeName = i1325[2]
  i1324.m_IntArgument = i1325[3]
  i1324.m_FloatArgument = i1325[4]
  i1324.m_StringArgument = i1325[5]
  i1324.m_BoolArgument = !!i1325[6]
  return i1324
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1326 = root || request.c( 'LayoutController' )
  var i1327 = data
  request.r(i1327[0], i1327[1], 0, i1326, 'CTA')
  i1326.hide = !!i1327[2]
  return i1326
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1328 = root || request.c( 'AudioController' )
  var i1329 = data
  request.r(i1329[0], i1329[1], 0, i1328, 'BGM')
  request.r(i1329[2], i1329[3], 0, i1328, 'musicSource')
  request.r(i1329[4], i1329[5], 0, i1328, 'SFXPool')
  return i1328
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1330 = root || request.c( 'LunaController' )
  var i1331 = data
  i1330.TimePlay = i1331[0]
  i1330.CountPlay = i1331[1]
  i1330.BGColor = new pc.Color(i1331[2], i1331[3], i1331[4], i1331[5])
  i1330.GameBGColor = new pc.Color(i1331[6], i1331[7], i1331[8], i1331[9])
  i1330.LevelTextColor = new pc.Color(i1331[10], i1331[11], i1331[12], i1331[13])
  i1330.TitleTextColor = new pc.Color(i1331[14], i1331[15], i1331[16], i1331[17])
  i1330.SubBGColor = new pc.Color(i1331[18], i1331[19], i1331[20], i1331[21])
  request.r(i1331[22], i1331[23], 0, i1330, 'time')
  request.r(i1331[24], i1331[25], 0, i1330, 'BGImage')
  request.r(i1331[26], i1331[27], 0, i1330, 'GameBGImage')
  request.r(i1331[28], i1331[29], 0, i1330, 'levelText')
  request.r(i1331[30], i1331[31], 0, i1330, 'titleText')
  request.r(i1331[32], i1331[33], 0, i1330, 'subBG')
  request.r(i1331[34], i1331[35], 0, i1330, 'endCard')
  var i1333 = i1331[36]
  var i1332 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1333.length; i += 2) {
  request.r(i1333[i + 0], i1333[i + 1], 1, i1332, '')
  }
  i1330.CTA = i1332
  i1330.count = i1331[37]
  return i1330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1336 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1337 = data
  i1336.ambientIntensity = i1337[0]
  i1336.reflectionIntensity = i1337[1]
  i1336.ambientMode = i1337[2]
  i1336.ambientLight = new pc.Color(i1337[3], i1337[4], i1337[5], i1337[6])
  i1336.ambientSkyColor = new pc.Color(i1337[7], i1337[8], i1337[9], i1337[10])
  i1336.ambientGroundColor = new pc.Color(i1337[11], i1337[12], i1337[13], i1337[14])
  i1336.ambientEquatorColor = new pc.Color(i1337[15], i1337[16], i1337[17], i1337[18])
  i1336.fogColor = new pc.Color(i1337[19], i1337[20], i1337[21], i1337[22])
  i1336.fogEndDistance = i1337[23]
  i1336.fogStartDistance = i1337[24]
  i1336.fogDensity = i1337[25]
  i1336.fog = !!i1337[26]
  request.r(i1337[27], i1337[28], 0, i1336, 'skybox')
  i1336.fogMode = i1337[29]
  var i1339 = i1337[30]
  var i1338 = []
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1339[i + 0]) );
  }
  i1336.lightmaps = i1338
  i1336.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1337[31], i1336.lightProbes)
  i1336.lightmapsMode = i1337[32]
  i1336.mixedBakeMode = i1337[33]
  i1336.environmentLightingMode = i1337[34]
  i1336.ambientProbe = new pc.SphericalHarmonicsL2(i1337[35])
  request.r(i1337[36], i1337[37], 0, i1336, 'customReflection')
  request.r(i1337[38], i1337[39], 0, i1336, 'defaultReflection')
  i1336.defaultReflectionMode = i1337[40]
  i1336.defaultReflectionResolution = i1337[41]
  i1336.sunLightObjectId = i1337[42]
  i1336.pixelLightCount = i1337[43]
  i1336.defaultReflectionHDR = !!i1337[44]
  i1336.hasLightDataAsset = !!i1337[45]
  i1336.hasManualGenerate = !!i1337[46]
  return i1336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1343 = data
  request.r(i1343[0], i1343[1], 0, i1342, 'lightmapColor')
  request.r(i1343[2], i1343[3], 0, i1342, 'lightmapDirection')
  request.r(i1343[4], i1343[5], 0, i1342, 'shadowMask')
  return i1342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1344 = root || new UnityEngine.LightProbes()
  var i1345 = data
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1353 = data
  var i1355 = i1353[0]
  var i1354 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1355[i + 0]));
  }
  i1352.ShaderCompilationErrors = i1354
  i1352.name = i1353[1]
  i1352.guid = i1353[2]
  var i1357 = i1353[3]
  var i1356 = []
  for(var i = 0; i < i1357.length; i += 1) {
    i1356.push( i1357[i + 0] );
  }
  i1352.shaderDefinedKeywords = i1356
  var i1359 = i1353[4]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1359[i + 0]) );
  }
  i1352.passes = i1358
  var i1361 = i1353[5]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1361[i + 0]) );
  }
  i1352.usePasses = i1360
  var i1363 = i1353[6]
  var i1362 = []
  for(var i = 0; i < i1363.length; i += 1) {
    i1362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1363[i + 0]) );
  }
  i1352.defaultParameterValues = i1362
  request.r(i1353[7], i1353[8], 0, i1352, 'unityFallbackShader')
  i1352.readDepth = !!i1353[9]
  i1352.hasDepthOnlyPass = !!i1353[10]
  i1352.isCreatedByShaderGraph = !!i1353[11]
  i1352.disableBatching = !!i1353[12]
  i1352.compiled = !!i1353[13]
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1367 = data
  i1366.shaderName = i1367[0]
  i1366.errorMessage = i1367[1]
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1370 = root || new pc.UnityShaderPass()
  var i1371 = data
  i1370.id = i1371[0]
  i1370.subShaderIndex = i1371[1]
  i1370.name = i1371[2]
  i1370.passType = i1371[3]
  i1370.grabPassTextureName = i1371[4]
  i1370.usePass = !!i1371[5]
  i1370.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[6], i1370.zTest)
  i1370.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[7], i1370.zWrite)
  i1370.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[8], i1370.culling)
  i1370.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1371[9], i1370.blending)
  i1370.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1371[10], i1370.alphaBlending)
  i1370.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[11], i1370.colorWriteMask)
  i1370.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[12], i1370.offsetUnits)
  i1370.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[13], i1370.offsetFactor)
  i1370.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[14], i1370.stencilRef)
  i1370.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[15], i1370.stencilReadMask)
  i1370.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1371[16], i1370.stencilWriteMask)
  i1370.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1371[17], i1370.stencilOp)
  i1370.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1371[18], i1370.stencilOpFront)
  i1370.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1371[19], i1370.stencilOpBack)
  var i1373 = i1371[20]
  var i1372 = []
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1373[i + 0]) );
  }
  i1370.tags = i1372
  var i1375 = i1371[21]
  var i1374 = []
  for(var i = 0; i < i1375.length; i += 1) {
    i1374.push( i1375[i + 0] );
  }
  i1370.passDefinedKeywords = i1374
  var i1377 = i1371[22]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1377[i + 0]) );
  }
  i1370.passDefinedKeywordGroups = i1376
  var i1379 = i1371[23]
  var i1378 = []
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1379[i + 0]) );
  }
  i1370.variants = i1378
  var i1381 = i1371[24]
  var i1380 = []
  for(var i = 0; i < i1381.length; i += 1) {
    i1380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1381[i + 0]) );
  }
  i1370.excludedVariants = i1380
  i1370.hasDepthReader = !!i1371[25]
  return i1370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1383 = data
  i1382.val = i1383[0]
  i1382.name = i1383[1]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1385 = data
  i1384.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1385[0], i1384.src)
  i1384.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1385[1], i1384.dst)
  i1384.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1385[2], i1384.op)
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1387 = data
  i1386.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1387[0], i1386.pass)
  i1386.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1387[1], i1386.fail)
  i1386.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1387[2], i1386.zFail)
  i1386.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1387[3], i1386.comp)
  return i1386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1391 = data
  i1390.name = i1391[0]
  i1390.value = i1391[1]
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1395 = data
  var i1397 = i1395[0]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( i1397[i + 0] );
  }
  i1394.keywords = i1396
  i1394.hasDiscard = !!i1395[1]
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1401 = data
  i1400.passId = i1401[0]
  i1400.subShaderIndex = i1401[1]
  var i1403 = i1401[2]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 1) {
    i1402.push( i1403[i + 0] );
  }
  i1400.keywords = i1402
  i1400.vertexProgram = i1401[3]
  i1400.fragmentProgram = i1401[4]
  i1400.exportedForWebGl2 = !!i1401[5]
  i1400.readDepth = !!i1401[6]
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1407 = data
  request.r(i1407[0], i1407[1], 0, i1406, 'shader')
  i1406.pass = i1407[2]
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1411 = data
  i1410.name = i1411[0]
  i1410.type = i1411[1]
  i1410.value = new pc.Vec4( i1411[2], i1411[3], i1411[4], i1411[5] )
  i1410.textureValue = i1411[6]
  i1410.shaderPropertyFlag = i1411[7]
  return i1410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1413 = data
  i1412.name = i1413[0]
  request.r(i1413[1], i1413[2], 0, i1412, 'texture')
  i1412.aabb = i1413[3]
  i1412.vertices = i1413[4]
  i1412.triangles = i1413[5]
  i1412.textureRect = UnityEngine.Rect.MinMaxRect(i1413[6], i1413[7], i1413[8], i1413[9])
  i1412.packedRect = UnityEngine.Rect.MinMaxRect(i1413[10], i1413[11], i1413[12], i1413[13])
  i1412.border = new pc.Vec4( i1413[14], i1413[15], i1413[16], i1413[17] )
  i1412.transparency = i1413[18]
  i1412.bounds = i1413[19]
  i1412.pixelsPerUnit = i1413[20]
  i1412.textureWidth = i1413[21]
  i1412.textureHeight = i1413[22]
  i1412.nativeSize = new pc.Vec2( i1413[23], i1413[24] )
  i1412.pivot = new pc.Vec2( i1413[25], i1413[26] )
  i1412.textureRectOffset = new pc.Vec2( i1413[27], i1413[28] )
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1415 = data
  i1414.name = i1415[0]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1417 = data
  i1416.name = i1417[0]
  i1416.ascent = i1417[1]
  i1416.originalLineHeight = i1417[2]
  i1416.fontSize = i1417[3]
  var i1419 = i1417[4]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1419[i + 0]) );
  }
  i1416.characterInfo = i1418
  request.r(i1417[5], i1417[6], 0, i1416, 'texture')
  i1416.originalFontSize = i1417[7]
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1423 = data
  i1422.index = i1423[0]
  i1422.advance = i1423[1]
  i1422.bearing = i1423[2]
  i1422.glyphWidth = i1423[3]
  i1422.glyphHeight = i1423[4]
  i1422.minX = i1423[5]
  i1422.maxX = i1423[6]
  i1422.minY = i1423[7]
  i1422.maxY = i1423[8]
  i1422.uvBottomLeftX = i1423[9]
  i1422.uvBottomLeftY = i1423[10]
  i1422.uvBottomRightX = i1423[11]
  i1422.uvBottomRightY = i1423[12]
  i1422.uvTopLeftX = i1423[13]
  i1422.uvTopLeftY = i1423[14]
  i1422.uvTopRightX = i1423[15]
  i1422.uvTopRightY = i1423[16]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1425 = data
  i1424.name = i1425[0]
  i1424.bytes64 = i1425[1]
  i1424.data = i1425[2]
  return i1424
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1426 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1427 = data
  var i1429 = i1427[0]
  var i1428 = []
  for(var i = 0; i < i1429.length; i += 2) {
  request.r(i1429[i + 0], i1429[i + 1], 2, i1428, '')
  }
  i1426.atlasAssets = i1428
  i1426.scale = i1427[1]
  request.r(i1427[2], i1427[3], 0, i1426, 'skeletonJSON')
  i1426.isUpgradingBlendModeMaterials = !!i1427[4]
  i1426.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1427[5], i1426.blendModeMaterials)
  var i1431 = i1427[6]
  var i1430 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1431.length; i += 2) {
  request.r(i1431[i + 0], i1431[i + 1], 1, i1430, '')
  }
  i1426.skeletonDataModifiers = i1430
  var i1433 = i1427[7]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( i1433[i + 0] );
  }
  i1426.fromAnimation = i1432
  var i1435 = i1427[8]
  var i1434 = []
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.push( i1435[i + 0] );
  }
  i1426.toAnimation = i1434
  i1426.duration = i1427[9]
  i1426.defaultMix = i1427[10]
  request.r(i1427[11], i1427[12], 0, i1426, 'controller')
  return i1426
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1438 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1439 = data
  i1438.applyAdditiveMaterial = !!i1439[0]
  var i1441 = i1439[1]
  var i1440 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1441[i + 0]));
  }
  i1438.additiveMaterials = i1440
  var i1443 = i1439[2]
  var i1442 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1443.length; i += 1) {
    i1442.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1443[i + 0]));
  }
  i1438.multiplyMaterials = i1442
  var i1445 = i1439[3]
  var i1444 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1445.length; i += 1) {
    i1444.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1445[i + 0]));
  }
  i1438.screenMaterials = i1444
  i1438.requiresBlendModeMaterials = !!i1439[4]
  return i1438
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1448 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1449 = data
  i1448.pageName = i1449[0]
  request.r(i1449[1], i1449[2], 0, i1448, 'material')
  return i1448
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1452 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1453 = data
  request.r(i1453[0], i1453[1], 0, i1452, 'atlasFile')
  var i1455 = i1453[2]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 2) {
  request.r(i1455[i + 0], i1455[i + 1], 2, i1454, '')
  }
  i1452.materials = i1454
  i1452.textureLoadingMode = i1453[3]
  request.r(i1453[4], i1453[5], 0, i1452, 'onDemandTextureLoader')
  return i1452
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1458 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1459 = data
  i1458.useSafeMode = !!i1459[0]
  i1458.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1459[1], i1458.safeModeOptions)
  i1458.timeScale = i1459[2]
  i1458.unscaledTimeScale = i1459[3]
  i1458.useSmoothDeltaTime = !!i1459[4]
  i1458.maxSmoothUnscaledTime = i1459[5]
  i1458.rewindCallbackMode = i1459[6]
  i1458.showUnityEditorReport = !!i1459[7]
  i1458.logBehaviour = i1459[8]
  i1458.drawGizmos = !!i1459[9]
  i1458.defaultRecyclable = !!i1459[10]
  i1458.defaultAutoPlay = i1459[11]
  i1458.defaultUpdateType = i1459[12]
  i1458.defaultTimeScaleIndependent = !!i1459[13]
  i1458.defaultEaseType = i1459[14]
  i1458.defaultEaseOvershootOrAmplitude = i1459[15]
  i1458.defaultEasePeriod = i1459[16]
  i1458.defaultAutoKill = !!i1459[17]
  i1458.defaultLoopType = i1459[18]
  i1458.debugMode = !!i1459[19]
  i1458.debugStoreTargetId = !!i1459[20]
  i1458.showPreviewPanel = !!i1459[21]
  i1458.storeSettingsLocation = i1459[22]
  i1458.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1459[23], i1458.modules)
  i1458.createASMDEF = !!i1459[24]
  i1458.showPlayingTweens = !!i1459[25]
  i1458.showPausedTweens = !!i1459[26]
  return i1458
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1460 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1461 = data
  i1460.logBehaviour = i1461[0]
  i1460.nestedTweenFailureBehaviour = i1461[1]
  return i1460
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1462 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1463 = data
  i1462.showPanel = !!i1463[0]
  i1462.audioEnabled = !!i1463[1]
  i1462.physicsEnabled = !!i1463[2]
  i1462.physics2DEnabled = !!i1463[3]
  i1462.spriteEnabled = !!i1463[4]
  i1462.uiEnabled = !!i1463[5]
  i1462.textMeshProEnabled = !!i1463[6]
  i1462.tk2DEnabled = !!i1463[7]
  i1462.deAudioEnabled = !!i1463[8]
  i1462.deUnityExtendedEnabled = !!i1463[9]
  i1462.epoOutlineEnabled = !!i1463[10]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1465 = data
  var i1467 = i1465[0]
  var i1466 = []
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1467[i + 0]) );
  }
  i1464.files = i1466
  i1464.componentToPrefabIds = i1465[1]
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1471 = data
  i1470.path = i1471[0]
  request.r(i1471[1], i1471[2], 0, i1470, 'unityObject')
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1473 = data
  var i1475 = i1473[0]
  var i1474 = []
  for(var i = 0; i < i1475.length; i += 1) {
    i1474.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1475[i + 0]) );
  }
  i1472.scriptsExecutionOrder = i1474
  var i1477 = i1473[1]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 1) {
    i1476.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1477[i + 0]) );
  }
  i1472.sortingLayers = i1476
  var i1479 = i1473[2]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1479[i + 0]) );
  }
  i1472.cullingLayers = i1478
  i1472.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1473[3], i1472.timeSettings)
  i1472.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1473[4], i1472.physicsSettings)
  i1472.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1473[5], i1472.physics2DSettings)
  i1472.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1473[6], i1472.qualitySettings)
  i1472.enableRealtimeShadows = !!i1473[7]
  i1472.enableAutoInstancing = !!i1473[8]
  i1472.enableStaticBatching = !!i1473[9]
  i1472.enableDynamicBatching = !!i1473[10]
  i1472.usePreservativeDynamicBatching = !!i1473[11]
  i1472.lightmapEncodingQuality = i1473[12]
  i1472.desiredColorSpace = i1473[13]
  var i1481 = i1473[14]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( i1481[i + 0] );
  }
  i1472.allTags = i1480
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1485 = data
  i1484.name = i1485[0]
  i1484.value = i1485[1]
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1489 = data
  i1488.id = i1489[0]
  i1488.name = i1489[1]
  i1488.value = i1489[2]
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1493 = data
  i1492.id = i1493[0]
  i1492.name = i1493[1]
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1495 = data
  i1494.fixedDeltaTime = i1495[0]
  i1494.maximumDeltaTime = i1495[1]
  i1494.timeScale = i1495[2]
  i1494.maximumParticleTimestep = i1495[3]
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1497 = data
  i1496.gravity = new pc.Vec3( i1497[0], i1497[1], i1497[2] )
  i1496.defaultSolverIterations = i1497[3]
  i1496.bounceThreshold = i1497[4]
  i1496.autoSyncTransforms = !!i1497[5]
  i1496.autoSimulation = !!i1497[6]
  var i1499 = i1497[7]
  var i1498 = []
  for(var i = 0; i < i1499.length; i += 1) {
    i1498.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1499[i + 0]) );
  }
  i1496.collisionMatrix = i1498
  return i1496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1503 = data
  i1502.enabled = !!i1503[0]
  i1502.layerId = i1503[1]
  i1502.otherLayerId = i1503[2]
  return i1502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1505 = data
  request.r(i1505[0], i1505[1], 0, i1504, 'material')
  i1504.gravity = new pc.Vec2( i1505[2], i1505[3] )
  i1504.positionIterations = i1505[4]
  i1504.velocityIterations = i1505[5]
  i1504.velocityThreshold = i1505[6]
  i1504.maxLinearCorrection = i1505[7]
  i1504.maxAngularCorrection = i1505[8]
  i1504.maxTranslationSpeed = i1505[9]
  i1504.maxRotationSpeed = i1505[10]
  i1504.baumgarteScale = i1505[11]
  i1504.baumgarteTOIScale = i1505[12]
  i1504.timeToSleep = i1505[13]
  i1504.linearSleepTolerance = i1505[14]
  i1504.angularSleepTolerance = i1505[15]
  i1504.defaultContactOffset = i1505[16]
  i1504.autoSimulation = !!i1505[17]
  i1504.queriesHitTriggers = !!i1505[18]
  i1504.queriesStartInColliders = !!i1505[19]
  i1504.callbacksOnDisable = !!i1505[20]
  i1504.reuseCollisionCallbacks = !!i1505[21]
  i1504.autoSyncTransforms = !!i1505[22]
  var i1507 = i1505[23]
  var i1506 = []
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1507[i + 0]) );
  }
  i1504.collisionMatrix = i1506
  return i1504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1511 = data
  i1510.enabled = !!i1511[0]
  i1510.layerId = i1511[1]
  i1510.otherLayerId = i1511[2]
  return i1510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1513 = data
  var i1515 = i1513[0]
  var i1514 = []
  for(var i = 0; i < i1515.length; i += 1) {
    i1514.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1515[i + 0]) );
  }
  i1512.qualityLevels = i1514
  var i1517 = i1513[1]
  var i1516 = []
  for(var i = 0; i < i1517.length; i += 1) {
    i1516.push( i1517[i + 0] );
  }
  i1512.names = i1516
  i1512.shadows = i1513[2]
  i1512.anisotropicFiltering = i1513[3]
  i1512.antiAliasing = i1513[4]
  i1512.lodBias = i1513[5]
  i1512.shadowCascades = i1513[6]
  i1512.shadowDistance = i1513[7]
  i1512.shadowmaskMode = i1513[8]
  i1512.shadowProjection = i1513[9]
  i1512.shadowResolution = i1513[10]
  i1512.softParticles = !!i1513[11]
  i1512.softVegetation = !!i1513[12]
  i1512.activeColorSpace = i1513[13]
  i1512.desiredColorSpace = i1513[14]
  i1512.masterTextureLimit = i1513[15]
  i1512.maxQueuedFrames = i1513[16]
  i1512.particleRaycastBudget = i1513[17]
  i1512.pixelLightCount = i1513[18]
  i1512.realtimeReflectionProbes = !!i1513[19]
  i1512.shadowCascade2Split = i1513[20]
  i1512.shadowCascade4Split = new pc.Vec3( i1513[21], i1513[22], i1513[23] )
  i1512.streamingMipmapsActive = !!i1513[24]
  i1512.vSyncCount = i1513[25]
  i1512.asyncUploadBufferSize = i1513[26]
  i1512.asyncUploadTimeSlice = i1513[27]
  i1512.billboardsFaceCameraPosition = !!i1513[28]
  i1512.shadowNearPlaneOffset = i1513[29]
  i1512.streamingMipmapsMemoryBudget = i1513[30]
  i1512.maximumLODLevel = i1513[31]
  i1512.streamingMipmapsAddAllCameras = !!i1513[32]
  i1512.streamingMipmapsMaxLevelReduction = i1513[33]
  i1512.streamingMipmapsRenderersPerFrame = i1513[34]
  i1512.resolutionScalingFixedDPIFactor = i1513[35]
  i1512.streamingMipmapsMaxFileIORequests = i1513[36]
  i1512.currentQualityLevel = i1513[37]
  return i1512
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[21],"74":[75],"76":[7],"77":[11,7],"78":[69],"21":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"24":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","DriveGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.UI.RectMask2D","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "146.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V03_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1932";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4856";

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

Deserializers.buildID = "444689ca-3be0-4144-baa0-a1e2ed9771a5";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

