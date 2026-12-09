var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1080 = root || request.c( 'UnityEngine.JointSpring' )
  var i1081 = data
  i1080.spring = i1081[0]
  i1080.damper = i1081[1]
  i1080.targetPosition = i1081[2]
  return i1080
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1082 = root || request.c( 'UnityEngine.JointMotor' )
  var i1083 = data
  i1082.m_TargetVelocity = i1083[0]
  i1082.m_Force = i1083[1]
  i1082.m_FreeSpin = i1083[2]
  return i1082
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1084 = root || request.c( 'UnityEngine.JointLimits' )
  var i1085 = data
  i1084.m_Min = i1085[0]
  i1084.m_Max = i1085[1]
  i1084.m_Bounciness = i1085[2]
  i1084.m_BounceMinVelocity = i1085[3]
  i1084.m_ContactDistance = i1085[4]
  i1084.minBounce = i1085[5]
  i1084.maxBounce = i1085[6]
  return i1084
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1086 = root || request.c( 'UnityEngine.JointDrive' )
  var i1087 = data
  i1086.m_PositionSpring = i1087[0]
  i1086.m_PositionDamper = i1087[1]
  i1086.m_MaximumForce = i1087[2]
  i1086.m_UseAcceleration = i1087[3]
  return i1086
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1088 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1089 = data
  i1088.m_Spring = i1089[0]
  i1088.m_Damper = i1089[1]
  return i1088
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1090 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1091 = data
  i1090.m_Limit = i1091[0]
  i1090.m_Bounciness = i1091[1]
  i1090.m_ContactDistance = i1091[2]
  return i1090
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1092 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1093 = data
  i1092.m_ExtremumSlip = i1093[0]
  i1092.m_ExtremumValue = i1093[1]
  i1092.m_AsymptoteSlip = i1093[2]
  i1092.m_AsymptoteValue = i1093[3]
  i1092.m_Stiffness = i1093[4]
  return i1092
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1094 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1095 = data
  i1094.m_LowerAngle = i1095[0]
  i1094.m_UpperAngle = i1095[1]
  return i1094
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1096 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1097 = data
  i1096.m_MotorSpeed = i1097[0]
  i1096.m_MaximumMotorTorque = i1097[1]
  return i1096
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1098 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1099 = data
  i1098.m_DampingRatio = i1099[0]
  i1098.m_Frequency = i1099[1]
  i1098.m_Angle = i1099[2]
  return i1098
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1100 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1101 = data
  i1100.m_LowerTranslation = i1101[0]
  i1100.m_UpperTranslation = i1101[1]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1103 = data
  i1102.name = i1103[0]
  i1102.width = i1103[1]
  i1102.height = i1103[2]
  i1102.mipmapCount = i1103[3]
  i1102.anisoLevel = i1103[4]
  i1102.filterMode = i1103[5]
  i1102.hdr = !!i1103[6]
  i1102.format = i1103[7]
  i1102.wrapMode = i1103[8]
  i1102.alphaIsTransparency = !!i1103[9]
  i1102.alphaSource = i1103[10]
  i1102.graphicsFormat = i1103[11]
  i1102.sRGBTexture = !!i1103[12]
  i1102.desiredColorSpace = i1103[13]
  i1102.wrapU = i1103[14]
  i1102.wrapV = i1103[15]
  return i1102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1104 = root || new pc.UnityMaterial()
  var i1105 = data
  i1104.name = i1105[0]
  request.r(i1105[1], i1105[2], 0, i1104, 'shader')
  i1104.renderQueue = i1105[3]
  i1104.enableInstancing = !!i1105[4]
  var i1107 = i1105[5]
  var i1106 = []
  for(var i = 0; i < i1107.length; i += 1) {
    i1106.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1107[i + 0]) );
  }
  i1104.floatParameters = i1106
  var i1109 = i1105[6]
  var i1108 = []
  for(var i = 0; i < i1109.length; i += 1) {
    i1108.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1109[i + 0]) );
  }
  i1104.colorParameters = i1108
  var i1111 = i1105[7]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 1) {
    i1110.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1111[i + 0]) );
  }
  i1104.vectorParameters = i1110
  var i1113 = i1105[8]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1113[i + 0]) );
  }
  i1104.textureParameters = i1112
  var i1115 = i1105[9]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1115[i + 0]) );
  }
  i1104.materialFlags = i1114
  return i1104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1119 = data
  i1118.name = i1119[0]
  i1118.value = i1119[1]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1123 = data
  i1122.name = i1123[0]
  i1122.value = new pc.Color(i1123[1], i1123[2], i1123[3], i1123[4])
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1127 = data
  i1126.name = i1127[0]
  i1126.value = new pc.Vec4( i1127[1], i1127[2], i1127[3], i1127[4] )
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1131 = data
  i1130.name = i1131[0]
  request.r(i1131[1], i1131[2], 0, i1130, 'value')
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1135 = data
  i1134.name = i1135[0]
  i1134.enabled = !!i1135[1]
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1137 = data
  i1136.name = i1137[0]
  i1136.index = i1137[1]
  i1136.startup = !!i1137[2]
  return i1136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1139 = data
  i1138.aspect = i1139[0]
  i1138.orthographic = !!i1139[1]
  i1138.orthographicSize = i1139[2]
  i1138.backgroundColor = new pc.Color(i1139[3], i1139[4], i1139[5], i1139[6])
  i1138.nearClipPlane = i1139[7]
  i1138.farClipPlane = i1139[8]
  i1138.fieldOfView = i1139[9]
  i1138.depth = i1139[10]
  i1138.clearFlags = i1139[11]
  i1138.cullingMask = i1139[12]
  i1138.rect = i1139[13]
  request.r(i1139[14], i1139[15], 0, i1138, 'targetTexture')
  i1138.usePhysicalProperties = !!i1139[16]
  i1138.focalLength = i1139[17]
  i1138.sensorSize = new pc.Vec2( i1139[18], i1139[19] )
  i1138.lensShift = new pc.Vec2( i1139[20], i1139[21] )
  i1138.gateFit = i1139[22]
  i1138.commandBufferCount = i1139[23]
  i1138.cameraType = i1139[24]
  i1138.enabled = !!i1139[25]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1141 = data
  i1140.name = i1141[0]
  i1140.tagId = i1141[1]
  i1140.enabled = !!i1141[2]
  i1140.isStatic = !!i1141[3]
  i1140.layer = i1141[4]
  return i1140
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1143 = data
  request.r(i1143[0], i1143[1], 0, i1142, 'm_FirstSelected')
  i1142.m_sendNavigationEvents = !!i1143[2]
  i1142.m_DragThreshold = i1143[3]
  return i1142
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1144 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1145 = data
  i1144.m_HorizontalAxis = i1145[0]
  i1144.m_VerticalAxis = i1145[1]
  i1144.m_SubmitButton = i1145[2]
  i1144.m_CancelButton = i1145[3]
  i1144.m_InputActionsPerSecond = i1145[4]
  i1144.m_RepeatDelay = i1145[5]
  i1144.m_ForceModuleActive = !!i1145[6]
  i1144.m_SendPointerHoverToParent = !!i1145[7]
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1147 = data
  i1146.pivot = new pc.Vec2( i1147[0], i1147[1] )
  i1146.anchorMin = new pc.Vec2( i1147[2], i1147[3] )
  i1146.anchorMax = new pc.Vec2( i1147[4], i1147[5] )
  i1146.sizeDelta = new pc.Vec2( i1147[6], i1147[7] )
  i1146.anchoredPosition3D = new pc.Vec3( i1147[8], i1147[9], i1147[10] )
  i1146.rotation = new pc.Quat(i1147[11], i1147[12], i1147[13], i1147[14])
  i1146.scale = new pc.Vec3( i1147[15], i1147[16], i1147[17] )
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1149 = data
  i1148.planeDistance = i1149[0]
  i1148.referencePixelsPerUnit = i1149[1]
  i1148.isFallbackOverlay = !!i1149[2]
  i1148.renderMode = i1149[3]
  i1148.renderOrder = i1149[4]
  i1148.sortingLayerName = i1149[5]
  i1148.sortingOrder = i1149[6]
  i1148.scaleFactor = i1149[7]
  request.r(i1149[8], i1149[9], 0, i1148, 'worldCamera')
  i1148.overrideSorting = !!i1149[10]
  i1148.pixelPerfect = !!i1149[11]
  i1148.targetDisplay = i1149[12]
  i1148.overridePixelPerfect = !!i1149[13]
  i1148.enabled = !!i1149[14]
  return i1148
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1150 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1151 = data
  i1150.m_UiScaleMode = i1151[0]
  i1150.m_ReferencePixelsPerUnit = i1151[1]
  i1150.m_ScaleFactor = i1151[2]
  i1150.m_ReferenceResolution = new pc.Vec2( i1151[3], i1151[4] )
  i1150.m_ScreenMatchMode = i1151[5]
  i1150.m_MatchWidthOrHeight = i1151[6]
  i1150.m_PhysicalUnit = i1151[7]
  i1150.m_FallbackScreenDPI = i1151[8]
  i1150.m_DefaultSpriteDPI = i1151[9]
  i1150.m_DynamicPixelsPerUnit = i1151[10]
  i1150.m_PresetInfoIsWorld = !!i1151[11]
  return i1150
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1152 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1153 = data
  i1152.m_IgnoreReversedGraphics = !!i1153[0]
  i1152.m_BlockingObjects = i1153[1]
  i1152.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1153[2] )
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1155 = data
  i1154.cullTransparentMesh = !!i1155[0]
  return i1154
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1156 = root || request.c( 'UnityEngine.UI.Image' )
  var i1157 = data
  request.r(i1157[0], i1157[1], 0, i1156, 'm_Sprite')
  i1156.m_Type = i1157[2]
  i1156.m_PreserveAspect = !!i1157[3]
  i1156.m_FillCenter = !!i1157[4]
  i1156.m_FillMethod = i1157[5]
  i1156.m_FillAmount = i1157[6]
  i1156.m_FillClockwise = !!i1157[7]
  i1156.m_FillOrigin = i1157[8]
  i1156.m_UseSpriteMesh = !!i1157[9]
  i1156.m_PixelsPerUnitMultiplier = i1157[10]
  request.r(i1157[11], i1157[12], 0, i1156, 'm_Material')
  i1156.m_Maskable = !!i1157[13]
  i1156.m_Color = new pc.Color(i1157[14], i1157[15], i1157[16], i1157[17])
  i1156.m_RaycastTarget = !!i1157[18]
  i1156.m_RaycastPadding = new pc.Vec4( i1157[19], i1157[20], i1157[21], i1157[22] )
  return i1156
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1158 = root || request.c( 'UnityEngine.UI.Text' )
  var i1159 = data
  i1158.m_FontData = request.d('UnityEngine.UI.FontData', i1159[0], i1158.m_FontData)
  i1158.m_Text = i1159[1]
  request.r(i1159[2], i1159[3], 0, i1158, 'm_Material')
  i1158.m_Maskable = !!i1159[4]
  i1158.m_Color = new pc.Color(i1159[5], i1159[6], i1159[7], i1159[8])
  i1158.m_RaycastTarget = !!i1159[9]
  i1158.m_RaycastPadding = new pc.Vec4( i1159[10], i1159[11], i1159[12], i1159[13] )
  return i1158
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1160 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1161 = data
  request.r(i1161[0], i1161[1], 0, i1160, 'm_Font')
  i1160.m_FontSize = i1161[2]
  i1160.m_FontStyle = i1161[3]
  i1160.m_BestFit = !!i1161[4]
  i1160.m_MinSize = i1161[5]
  i1160.m_MaxSize = i1161[6]
  i1160.m_Alignment = i1161[7]
  i1160.m_AlignByGeometry = !!i1161[8]
  i1160.m_RichText = !!i1161[9]
  i1160.m_HorizontalOverflow = i1161[10]
  i1160.m_VerticalOverflow = i1161[11]
  i1160.m_LineSpacing = i1161[12]
  return i1160
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1162 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1163 = data
  request.r(i1163[0], i1163[1], 0, i1162, 'm_FillRect')
  request.r(i1163[2], i1163[3], 0, i1162, 'm_HandleRect')
  i1162.m_Direction = i1163[4]
  i1162.m_MinValue = i1163[5]
  i1162.m_MaxValue = i1163[6]
  i1162.m_WholeNumbers = !!i1163[7]
  i1162.m_Value = i1163[8]
  i1162.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1163[9], i1162.m_OnValueChanged)
  i1162.m_Navigation = request.d('UnityEngine.UI.Navigation', i1163[10], i1162.m_Navigation)
  i1162.m_Transition = i1163[11]
  i1162.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1163[12], i1162.m_Colors)
  i1162.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1163[13], i1162.m_SpriteState)
  i1162.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1163[14], i1162.m_AnimationTriggers)
  i1162.m_Interactable = !!i1163[15]
  request.r(i1163[16], i1163[17], 0, i1162, 'm_TargetGraphic')
  return i1162
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1164 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1165 = data
  i1164.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1165[0], i1164.m_PersistentCalls)
  return i1164
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1166 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1167 = data
  var i1169 = i1167[0]
  var i1168 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.add(request.d('UnityEngine.Events.PersistentCall', i1169[i + 0]));
  }
  i1166.m_Calls = i1168
  return i1166
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1172 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1173 = data
  request.r(i1173[0], i1173[1], 0, i1172, 'm_Target')
  i1172.m_TargetAssemblyTypeName = i1173[2]
  i1172.m_MethodName = i1173[3]
  i1172.m_Mode = i1173[4]
  i1172.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1173[5], i1172.m_Arguments)
  i1172.m_CallState = i1173[6]
  return i1172
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1174 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1175 = data
  i1174.m_Mode = i1175[0]
  i1174.m_WrapAround = !!i1175[1]
  request.r(i1175[2], i1175[3], 0, i1174, 'm_SelectOnUp')
  request.r(i1175[4], i1175[5], 0, i1174, 'm_SelectOnDown')
  request.r(i1175[6], i1175[7], 0, i1174, 'm_SelectOnLeft')
  request.r(i1175[8], i1175[9], 0, i1174, 'm_SelectOnRight')
  return i1174
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1176 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1177 = data
  i1176.m_NormalColor = new pc.Color(i1177[0], i1177[1], i1177[2], i1177[3])
  i1176.m_HighlightedColor = new pc.Color(i1177[4], i1177[5], i1177[6], i1177[7])
  i1176.m_PressedColor = new pc.Color(i1177[8], i1177[9], i1177[10], i1177[11])
  i1176.m_SelectedColor = new pc.Color(i1177[12], i1177[13], i1177[14], i1177[15])
  i1176.m_DisabledColor = new pc.Color(i1177[16], i1177[17], i1177[18], i1177[19])
  i1176.m_ColorMultiplier = i1177[20]
  i1176.m_FadeDuration = i1177[21]
  return i1176
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1178 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1179 = data
  request.r(i1179[0], i1179[1], 0, i1178, 'm_HighlightedSprite')
  request.r(i1179[2], i1179[3], 0, i1178, 'm_PressedSprite')
  request.r(i1179[4], i1179[5], 0, i1178, 'm_SelectedSprite')
  request.r(i1179[6], i1179[7], 0, i1178, 'm_DisabledSprite')
  return i1178
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1180 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1181 = data
  i1180.m_NormalTrigger = i1181[0]
  i1180.m_HighlightedTrigger = i1181[1]
  i1180.m_PressedTrigger = i1181[2]
  i1180.m_SelectedTrigger = i1181[3]
  i1180.m_DisabledTrigger = i1181[4]
  return i1180
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1182 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1183 = data
  i1182.m_ShowMaskGraphic = !!i1183[0]
  return i1182
}

Deserializers["FocusGameController"] = function (request, data, root) {
  var i1184 = root || request.c( 'FocusGameController' )
  var i1185 = data
  request.r(i1185[0], i1185[1], 0, i1184, 'LevelRoot')
  request.r(i1185[2], i1185[3], 0, i1184, 'DragLayer')
  var i1187 = i1185[4]
  var i1186 = new (System.Collections.Generic.List$1(Bridge.ns('FocusStep')))
  for(var i = 0; i < i1187.length; i += 1) {
    i1186.add(request.d('FocusStep', i1187[i + 0]));
  }
  i1184.Steps = i1186
  i1184.ReactLockTime = i1185[5]
  i1184.ReturnTime = i1185[6]
  request.r(i1185[7], i1185[8], 0, i1184, 'CurrentStepText')
  request.r(i1185[9], i1185[10], 0, i1184, 'MaxStepText')
  request.r(i1185[11], i1185[12], 0, i1184, 'Slider')
  i1184.FillSliderByProgress = !!i1185[13]
  request.r(i1185[14], i1185[15], 0, i1184, 'WinFrame')
  request.r(i1185[16], i1185[17], 0, i1184, 'FailFrame')
  i1184.WinDelay = i1185[18]
  i1184.FailDelay = i1185[19]
  request.r(i1185[20], i1185[21], 0, i1184, 'HintButton')
  request.r(i1185[22], i1185[23], 0, i1184, 'HintCountText')
  i1184.HintCount = i1185[24]
  request.r(i1185[25], i1185[26], 0, i1184, 'Hand')
  i1184.TutorialStepIndex = i1185[27]
  request.r(i1185[28], i1185[29], 0, i1184, 'DefaultPickupSfx')
  i1184.ComicBlockTime = i1185[30]
  i1184.ComicChatDelays = i1185[31]
  i1184.ComicBgFade = i1185[32]
  i1184.ComicChatPop = i1185[33]
  i1184.ComicEndDelay = i1185[34]
  return i1184
}

Deserializers["FocusStep"] = function (request, data, root) {
  var i1190 = root || request.c( 'FocusStep' )
  var i1191 = data
  i1190.Name = i1191[0]
  i1190.IsTap = !!i1191[1]
  request.r(i1191[2], i1191[3], 0, i1190, 'Drag')
  request.r(i1191[4], i1191[5], 0, i1190, 'Target')
  request.r(i1191[6], i1191[7], 0, i1190, 'DragImage')
  request.r(i1191[8], i1191[9], 0, i1190, 'PickupSkeleton')
  i1190.PickupSkin = i1191[10]
  i1190.ReturnSkin = i1191[11]
  var i1193 = i1191[12]
  var i1192 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1193.length; i += 2) {
  request.r(i1193[i + 0], i1193[i + 1], 1, i1192, '')
  }
  i1190.EnableOnDone = i1192
  var i1195 = i1191[13]
  var i1194 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1195.length; i += 2) {
  request.r(i1195[i + 0], i1195[i + 1], 1, i1194, '')
  }
  i1190.DisableOnDone = i1194
  var i1197 = i1191[14]
  var i1196 = new (System.Collections.Generic.List$1(Bridge.ns('FocusSkin')))
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.add(request.d('FocusSkin', i1197[i + 0]));
  }
  i1190.SkinsOnDone = i1196
  var i1199 = i1191[15]
  var i1198 = new (System.Collections.Generic.List$1(Bridge.ns('FocusAnim')))
  for(var i = 0; i < i1199.length; i += 1) {
    i1198.add(request.d('FocusAnim', i1199[i + 0]));
  }
  i1190.AnimsOnDone = i1198
  var i1201 = i1191[16]
  var i1200 = new (System.Collections.Generic.List$1(Bridge.ns('FocusSfx')))
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.add(request.d('FocusSfx', i1201[i + 0]));
  }
  i1190.DoneSfx = i1200
  return i1190
}

Deserializers["FocusSkin"] = function (request, data, root) {
  var i1206 = root || request.c( 'FocusSkin' )
  var i1207 = data
  request.r(i1207[0], i1207[1], 0, i1206, 'Skeleton')
  i1206.Skin = i1207[2]
  return i1206
}

Deserializers["FocusAnim"] = function (request, data, root) {
  var i1210 = root || request.c( 'FocusAnim' )
  var i1211 = data
  request.r(i1211[0], i1211[1], 0, i1210, 'Skeleton')
  i1210.Anim = i1211[2]
  i1210.Time = i1211[3]
  i1210.Next = i1211[4]
  return i1210
}

Deserializers["FocusSfx"] = function (request, data, root) {
  var i1214 = root || request.c( 'FocusSfx' )
  var i1215 = data
  request.r(i1215[0], i1215[1], 0, i1214, 'Clip')
  i1214.Delay = i1215[2]
  return i1214
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1216 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1217 = data
  request.r(i1217[0], i1217[1], 0, i1216, 'skeletonDataAsset')
  request.r(i1217[2], i1217[3], 0, i1216, 'additiveMaterial')
  request.r(i1217[4], i1217[5], 0, i1216, 'multiplyMaterial')
  request.r(i1217[6], i1217[7], 0, i1216, 'screenMaterial')
  i1216.forceAdditiveMaterial = !!i1217[8]
  i1216.initialSkinName = i1217[9]
  i1216.initialFlipX = !!i1217[10]
  i1216.initialFlipY = !!i1217[11]
  i1216.startingAnimation = i1217[12]
  i1216.startingLoop = !!i1217[13]
  i1216.timeScale = i1217[14]
  i1216.freeze = !!i1217[15]
  i1216.layoutScaleMode = i1217[16]
  i1216.updateWhenInvisible = i1217[17]
  i1216.allowMultipleCanvasRenderers = !!i1217[18]
  var i1219 = i1217[19]
  var i1218 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1219.length; i += 2) {
  request.r(i1219[i + 0], i1219[i + 1], 1, i1218, '')
  }
  i1216.canvasRenderers = i1218
  i1216.enableSeparatorSlots = !!i1217[20]
  i1216.updateSeparatorPartLocation = !!i1217[21]
  i1216.updateSeparatorPartScale = !!i1217[22]
  i1216.disableMeshAssignmentOnOverride = !!i1217[23]
  i1216.m_SkeletonColor = new pc.Color(i1217[24], i1217[25], i1217[26], i1217[27])
  i1216.referenceSize = new pc.Vec2( i1217[28], i1217[29] )
  i1216.pivotOffset = new pc.Vec2( i1217[30], i1217[31] )
  i1216.referenceScale = i1217[32]
  i1216.layoutScale = i1217[33]
  i1216.rectTransformSize = new pc.Vec2( i1217[34], i1217[35] )
  i1216.editReferenceRect = !!i1217[36]
  var i1221 = i1217[37]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( i1221[i + 0] );
  }
  i1216.separatorSlotNames = i1220
  var i1223 = i1217[38]
  var i1222 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1223.length; i += 2) {
  request.r(i1223[i + 0], i1223[i + 1], 1, i1222, '')
  }
  i1216.separatorParts = i1222
  i1216.physicsPositionInheritanceFactor = new pc.Vec2( i1217[39], i1217[40] )
  i1216.physicsRotationInheritanceFactor = i1217[41]
  request.r(i1217[42], i1217[43], 0, i1216, 'physicsMovementRelativeTo')
  i1216.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1217[44], i1216.meshGenerator)
  i1216.updateTiming = i1217[45]
  i1216.unscaledTime = !!i1217[46]
  request.r(i1217[47], i1217[48], 0, i1216, 'm_Material')
  i1216.m_Maskable = !!i1217[49]
  i1216.m_Color = new pc.Color(i1217[50], i1217[51], i1217[52], i1217[53])
  i1216.m_RaycastTarget = !!i1217[54]
  i1216.m_RaycastPadding = new pc.Vec4( i1217[55], i1217[56], i1217[57], i1217[58] )
  return i1216
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1230 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1231 = data
  i1230.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1231[0], i1230.settings)
  return i1230
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1232 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1233 = data
  i1232.useClipping = !!i1233[0]
  i1232.zSpacing = i1233[1]
  i1232.tintBlack = !!i1233[2]
  i1232.canvasGroupCompatible = !!i1233[3]
  i1232.pmaVertexColors = !!i1233[4]
  i1232.addNormals = !!i1233[5]
  i1232.calculateTangents = !!i1233[6]
  i1232.immutableTriangles = !!i1233[7]
  return i1232
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1234 = root || request.c( 'UnityEngine.UI.Button' )
  var i1235 = data
  i1234.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1235[0], i1234.m_OnClick)
  i1234.m_Navigation = request.d('UnityEngine.UI.Navigation', i1235[1], i1234.m_Navigation)
  i1234.m_Transition = i1235[2]
  i1234.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1235[3], i1234.m_Colors)
  i1234.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1235[4], i1234.m_SpriteState)
  i1234.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1235[5], i1234.m_AnimationTriggers)
  i1234.m_Interactable = !!i1235[6]
  request.r(i1235[7], i1235[8], 0, i1234, 'm_TargetGraphic')
  return i1234
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1236 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1237 = data
  i1236.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1237[0], i1236.m_PersistentCalls)
  return i1236
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1238 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1239 = data
  i1238.targetIsSelf = !!i1239[0]
  request.r(i1239[1], i1239[2], 0, i1238, 'targetGO')
  i1238.tweenTargetIsTargetGO = !!i1239[3]
  i1238.delay = i1239[4]
  i1238.duration = i1239[5]
  i1238.easeType = i1239[6]
  i1238.easeCurve = new pc.AnimationCurve( { keys_flow: i1239[7] } )
  i1238.loopType = i1239[8]
  i1238.loops = i1239[9]
  i1238.id = i1239[10]
  i1238.isRelative = !!i1239[11]
  i1238.isFrom = !!i1239[12]
  i1238.isIndependentUpdate = !!i1239[13]
  i1238.autoKill = !!i1239[14]
  i1238.autoGenerate = !!i1239[15]
  i1238.isActive = !!i1239[16]
  i1238.isValid = !!i1239[17]
  request.r(i1239[18], i1239[19], 0, i1238, 'target')
  i1238.animationType = i1239[20]
  i1238.targetType = i1239[21]
  i1238.forcedTargetType = i1239[22]
  i1238.autoPlay = !!i1239[23]
  i1238.useTargetAsV3 = !!i1239[24]
  i1238.endValueFloat = i1239[25]
  i1238.endValueV3 = new pc.Vec3( i1239[26], i1239[27], i1239[28] )
  i1238.endValueV2 = new pc.Vec2( i1239[29], i1239[30] )
  i1238.endValueColor = new pc.Color(i1239[31], i1239[32], i1239[33], i1239[34])
  i1238.endValueString = i1239[35]
  i1238.endValueRect = UnityEngine.Rect.MinMaxRect(i1239[36], i1239[37], i1239[38], i1239[39])
  request.r(i1239[40], i1239[41], 0, i1238, 'endValueTransform')
  i1238.optionalBool0 = !!i1239[42]
  i1238.optionalBool1 = !!i1239[43]
  i1238.optionalFloat0 = i1239[44]
  i1238.optionalInt0 = i1239[45]
  i1238.optionalRotationMode = i1239[46]
  i1238.optionalScrambleMode = i1239[47]
  i1238.optionalShakeRandomnessMode = i1239[48]
  i1238.optionalString = i1239[49]
  i1238.updateType = i1239[50]
  i1238.isSpeedBased = !!i1239[51]
  i1238.hasOnStart = !!i1239[52]
  i1238.hasOnPlay = !!i1239[53]
  i1238.hasOnUpdate = !!i1239[54]
  i1238.hasOnStepComplete = !!i1239[55]
  i1238.hasOnComplete = !!i1239[56]
  i1238.hasOnTweenCreated = !!i1239[57]
  i1238.hasOnRewind = !!i1239[58]
  i1238.onStart = request.d('UnityEngine.Events.UnityEvent', i1239[59], i1238.onStart)
  i1238.onPlay = request.d('UnityEngine.Events.UnityEvent', i1239[60], i1238.onPlay)
  i1238.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1239[61], i1238.onUpdate)
  i1238.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1239[62], i1238.onStepComplete)
  i1238.onComplete = request.d('UnityEngine.Events.UnityEvent', i1239[63], i1238.onComplete)
  i1238.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1239[64], i1238.onTweenCreated)
  i1238.onRewind = request.d('UnityEngine.Events.UnityEvent', i1239[65], i1238.onRewind)
  return i1238
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1240 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1241 = data
  i1240.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1241[0], i1240.m_PersistentCalls)
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1243 = data
  request.r(i1243[0], i1243[1], 0, i1242, 'clip')
  request.r(i1243[2], i1243[3], 0, i1242, 'outputAudioMixerGroup')
  i1242.playOnAwake = !!i1243[4]
  i1242.loop = !!i1243[5]
  i1242.time = i1243[6]
  i1242.volume = i1243[7]
  i1242.pitch = i1243[8]
  i1242.enabled = !!i1243[9]
  return i1242
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1244 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1245 = data
  request.r(i1245[0], i1245[1], 0, i1244, 'm_ObjectArgument')
  i1244.m_ObjectArgumentAssemblyTypeName = i1245[2]
  i1244.m_IntArgument = i1245[3]
  i1244.m_FloatArgument = i1245[4]
  i1244.m_StringArgument = i1245[5]
  i1244.m_BoolArgument = !!i1245[6]
  return i1244
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1246 = root || request.c( 'LayoutController' )
  var i1247 = data
  request.r(i1247[0], i1247[1], 0, i1246, 'CTA')
  i1246.hide = !!i1247[2]
  return i1246
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1248 = root || request.c( 'AudioController' )
  var i1249 = data
  request.r(i1249[0], i1249[1], 0, i1248, 'BGM')
  request.r(i1249[2], i1249[3], 0, i1248, 'musicSource')
  request.r(i1249[4], i1249[5], 0, i1248, 'SFXPool')
  return i1248
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1250 = root || request.c( 'LunaController' )
  var i1251 = data
  i1250.TimePlay = i1251[0]
  i1250.CountPlay = i1251[1]
  i1250.BGColor = new pc.Color(i1251[2], i1251[3], i1251[4], i1251[5])
  i1250.GameBGColor = new pc.Color(i1251[6], i1251[7], i1251[8], i1251[9])
  i1250.LevelTextColor = new pc.Color(i1251[10], i1251[11], i1251[12], i1251[13])
  i1250.TitleTextColor = new pc.Color(i1251[14], i1251[15], i1251[16], i1251[17])
  i1250.SubBGColor = new pc.Color(i1251[18], i1251[19], i1251[20], i1251[21])
  request.r(i1251[22], i1251[23], 0, i1250, 'time')
  request.r(i1251[24], i1251[25], 0, i1250, 'BGImage')
  request.r(i1251[26], i1251[27], 0, i1250, 'GameBGImage')
  request.r(i1251[28], i1251[29], 0, i1250, 'levelText')
  request.r(i1251[30], i1251[31], 0, i1250, 'titleText')
  request.r(i1251[32], i1251[33], 0, i1250, 'subBG')
  request.r(i1251[34], i1251[35], 0, i1250, 'endCard')
  var i1253 = i1251[36]
  var i1252 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1253.length; i += 2) {
  request.r(i1253[i + 0], i1253[i + 1], 1, i1252, '')
  }
  i1250.CTA = i1252
  i1250.count = i1251[37]
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1257 = data
  i1256.ambientIntensity = i1257[0]
  i1256.reflectionIntensity = i1257[1]
  i1256.ambientMode = i1257[2]
  i1256.ambientLight = new pc.Color(i1257[3], i1257[4], i1257[5], i1257[6])
  i1256.ambientSkyColor = new pc.Color(i1257[7], i1257[8], i1257[9], i1257[10])
  i1256.ambientGroundColor = new pc.Color(i1257[11], i1257[12], i1257[13], i1257[14])
  i1256.ambientEquatorColor = new pc.Color(i1257[15], i1257[16], i1257[17], i1257[18])
  i1256.fogColor = new pc.Color(i1257[19], i1257[20], i1257[21], i1257[22])
  i1256.fogEndDistance = i1257[23]
  i1256.fogStartDistance = i1257[24]
  i1256.fogDensity = i1257[25]
  i1256.fog = !!i1257[26]
  request.r(i1257[27], i1257[28], 0, i1256, 'skybox')
  i1256.fogMode = i1257[29]
  var i1259 = i1257[30]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1259[i + 0]) );
  }
  i1256.lightmaps = i1258
  i1256.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1257[31], i1256.lightProbes)
  i1256.lightmapsMode = i1257[32]
  i1256.mixedBakeMode = i1257[33]
  i1256.environmentLightingMode = i1257[34]
  i1256.ambientProbe = new pc.SphericalHarmonicsL2(i1257[35])
  request.r(i1257[36], i1257[37], 0, i1256, 'customReflection')
  request.r(i1257[38], i1257[39], 0, i1256, 'defaultReflection')
  i1256.defaultReflectionMode = i1257[40]
  i1256.defaultReflectionResolution = i1257[41]
  i1256.sunLightObjectId = i1257[42]
  i1256.pixelLightCount = i1257[43]
  i1256.defaultReflectionHDR = !!i1257[44]
  i1256.hasLightDataAsset = !!i1257[45]
  i1256.hasManualGenerate = !!i1257[46]
  return i1256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1263 = data
  request.r(i1263[0], i1263[1], 0, i1262, 'lightmapColor')
  request.r(i1263[2], i1263[3], 0, i1262, 'lightmapDirection')
  request.r(i1263[4], i1263[5], 0, i1262, 'shadowMask')
  return i1262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1264 = root || new UnityEngine.LightProbes()
  var i1265 = data
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1273 = data
  var i1275 = i1273[0]
  var i1274 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1275[i + 0]));
  }
  i1272.ShaderCompilationErrors = i1274
  i1272.name = i1273[1]
  i1272.guid = i1273[2]
  var i1277 = i1273[3]
  var i1276 = []
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.push( i1277[i + 0] );
  }
  i1272.shaderDefinedKeywords = i1276
  var i1279 = i1273[4]
  var i1278 = []
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1279[i + 0]) );
  }
  i1272.passes = i1278
  var i1281 = i1273[5]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 1) {
    i1280.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1281[i + 0]) );
  }
  i1272.usePasses = i1280
  var i1283 = i1273[6]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1283[i + 0]) );
  }
  i1272.defaultParameterValues = i1282
  request.r(i1273[7], i1273[8], 0, i1272, 'unityFallbackShader')
  i1272.readDepth = !!i1273[9]
  i1272.hasDepthOnlyPass = !!i1273[10]
  i1272.isCreatedByShaderGraph = !!i1273[11]
  i1272.disableBatching = !!i1273[12]
  i1272.compiled = !!i1273[13]
  return i1272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1287 = data
  i1286.shaderName = i1287[0]
  i1286.errorMessage = i1287[1]
  return i1286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1290 = root || new pc.UnityShaderPass()
  var i1291 = data
  i1290.id = i1291[0]
  i1290.subShaderIndex = i1291[1]
  i1290.name = i1291[2]
  i1290.passType = i1291[3]
  i1290.grabPassTextureName = i1291[4]
  i1290.usePass = !!i1291[5]
  i1290.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[6], i1290.zTest)
  i1290.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[7], i1290.zWrite)
  i1290.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[8], i1290.culling)
  i1290.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1291[9], i1290.blending)
  i1290.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1291[10], i1290.alphaBlending)
  i1290.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[11], i1290.colorWriteMask)
  i1290.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[12], i1290.offsetUnits)
  i1290.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[13], i1290.offsetFactor)
  i1290.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[14], i1290.stencilRef)
  i1290.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[15], i1290.stencilReadMask)
  i1290.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1291[16], i1290.stencilWriteMask)
  i1290.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1291[17], i1290.stencilOp)
  i1290.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1291[18], i1290.stencilOpFront)
  i1290.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1291[19], i1290.stencilOpBack)
  var i1293 = i1291[20]
  var i1292 = []
  for(var i = 0; i < i1293.length; i += 1) {
    i1292.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1293[i + 0]) );
  }
  i1290.tags = i1292
  var i1295 = i1291[21]
  var i1294 = []
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.push( i1295[i + 0] );
  }
  i1290.passDefinedKeywords = i1294
  var i1297 = i1291[22]
  var i1296 = []
  for(var i = 0; i < i1297.length; i += 1) {
    i1296.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1297[i + 0]) );
  }
  i1290.passDefinedKeywordGroups = i1296
  var i1299 = i1291[23]
  var i1298 = []
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1299[i + 0]) );
  }
  i1290.variants = i1298
  var i1301 = i1291[24]
  var i1300 = []
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1301[i + 0]) );
  }
  i1290.excludedVariants = i1300
  i1290.hasDepthReader = !!i1291[25]
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1303 = data
  i1302.val = i1303[0]
  i1302.name = i1303[1]
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1305 = data
  i1304.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1305[0], i1304.src)
  i1304.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1305[1], i1304.dst)
  i1304.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1305[2], i1304.op)
  return i1304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1306 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1307 = data
  i1306.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1307[0], i1306.pass)
  i1306.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1307[1], i1306.fail)
  i1306.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1307[2], i1306.zFail)
  i1306.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1307[3], i1306.comp)
  return i1306
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1311 = data
  i1310.name = i1311[0]
  i1310.value = i1311[1]
  return i1310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1315 = data
  var i1317 = i1315[0]
  var i1316 = []
  for(var i = 0; i < i1317.length; i += 1) {
    i1316.push( i1317[i + 0] );
  }
  i1314.keywords = i1316
  i1314.hasDiscard = !!i1315[1]
  return i1314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1321 = data
  i1320.passId = i1321[0]
  i1320.subShaderIndex = i1321[1]
  var i1323 = i1321[2]
  var i1322 = []
  for(var i = 0; i < i1323.length; i += 1) {
    i1322.push( i1323[i + 0] );
  }
  i1320.keywords = i1322
  i1320.vertexProgram = i1321[3]
  i1320.fragmentProgram = i1321[4]
  i1320.exportedForWebGl2 = !!i1321[5]
  i1320.readDepth = !!i1321[6]
  return i1320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1327 = data
  request.r(i1327[0], i1327[1], 0, i1326, 'shader')
  i1326.pass = i1327[2]
  return i1326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1331 = data
  i1330.name = i1331[0]
  i1330.type = i1331[1]
  i1330.value = new pc.Vec4( i1331[2], i1331[3], i1331[4], i1331[5] )
  i1330.textureValue = i1331[6]
  i1330.shaderPropertyFlag = i1331[7]
  return i1330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1333 = data
  i1332.name = i1333[0]
  request.r(i1333[1], i1333[2], 0, i1332, 'texture')
  i1332.aabb = i1333[3]
  i1332.vertices = i1333[4]
  i1332.triangles = i1333[5]
  i1332.textureRect = UnityEngine.Rect.MinMaxRect(i1333[6], i1333[7], i1333[8], i1333[9])
  i1332.packedRect = UnityEngine.Rect.MinMaxRect(i1333[10], i1333[11], i1333[12], i1333[13])
  i1332.border = new pc.Vec4( i1333[14], i1333[15], i1333[16], i1333[17] )
  i1332.transparency = i1333[18]
  i1332.bounds = i1333[19]
  i1332.pixelsPerUnit = i1333[20]
  i1332.textureWidth = i1333[21]
  i1332.textureHeight = i1333[22]
  i1332.nativeSize = new pc.Vec2( i1333[23], i1333[24] )
  i1332.pivot = new pc.Vec2( i1333[25], i1333[26] )
  i1332.textureRectOffset = new pc.Vec2( i1333[27], i1333[28] )
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1335 = data
  i1334.name = i1335[0]
  return i1334
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1336 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1337 = data
  i1336.name = i1337[0]
  i1336.ascent = i1337[1]
  i1336.originalLineHeight = i1337[2]
  i1336.fontSize = i1337[3]
  var i1339 = i1337[4]
  var i1338 = []
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1339[i + 0]) );
  }
  i1336.characterInfo = i1338
  request.r(i1337[5], i1337[6], 0, i1336, 'texture')
  i1336.originalFontSize = i1337[7]
  return i1336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1343 = data
  i1342.index = i1343[0]
  i1342.advance = i1343[1]
  i1342.bearing = i1343[2]
  i1342.glyphWidth = i1343[3]
  i1342.glyphHeight = i1343[4]
  i1342.minX = i1343[5]
  i1342.maxX = i1343[6]
  i1342.minY = i1343[7]
  i1342.maxY = i1343[8]
  i1342.uvBottomLeftX = i1343[9]
  i1342.uvBottomLeftY = i1343[10]
  i1342.uvBottomRightX = i1343[11]
  i1342.uvBottomRightY = i1343[12]
  i1342.uvTopLeftX = i1343[13]
  i1342.uvTopLeftY = i1343[14]
  i1342.uvTopRightX = i1343[15]
  i1342.uvTopRightY = i1343[16]
  return i1342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1345 = data
  i1344.name = i1345[0]
  i1344.bytes64 = i1345[1]
  i1344.data = i1345[2]
  return i1344
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1346 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1347 = data
  var i1349 = i1347[0]
  var i1348 = []
  for(var i = 0; i < i1349.length; i += 2) {
  request.r(i1349[i + 0], i1349[i + 1], 2, i1348, '')
  }
  i1346.atlasAssets = i1348
  i1346.scale = i1347[1]
  request.r(i1347[2], i1347[3], 0, i1346, 'skeletonJSON')
  i1346.isUpgradingBlendModeMaterials = !!i1347[4]
  i1346.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1347[5], i1346.blendModeMaterials)
  var i1351 = i1347[6]
  var i1350 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1351.length; i += 2) {
  request.r(i1351[i + 0], i1351[i + 1], 1, i1350, '')
  }
  i1346.skeletonDataModifiers = i1350
  var i1353 = i1347[7]
  var i1352 = []
  for(var i = 0; i < i1353.length; i += 1) {
    i1352.push( i1353[i + 0] );
  }
  i1346.fromAnimation = i1352
  var i1355 = i1347[8]
  var i1354 = []
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.push( i1355[i + 0] );
  }
  i1346.toAnimation = i1354
  i1346.duration = i1347[9]
  i1346.defaultMix = i1347[10]
  request.r(i1347[11], i1347[12], 0, i1346, 'controller')
  return i1346
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1358 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1359 = data
  i1358.applyAdditiveMaterial = !!i1359[0]
  var i1361 = i1359[1]
  var i1360 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1361[i + 0]));
  }
  i1358.additiveMaterials = i1360
  var i1363 = i1359[2]
  var i1362 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1363.length; i += 1) {
    i1362.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1363[i + 0]));
  }
  i1358.multiplyMaterials = i1362
  var i1365 = i1359[3]
  var i1364 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1365.length; i += 1) {
    i1364.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1365[i + 0]));
  }
  i1358.screenMaterials = i1364
  i1358.requiresBlendModeMaterials = !!i1359[4]
  return i1358
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1368 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1369 = data
  i1368.pageName = i1369[0]
  request.r(i1369[1], i1369[2], 0, i1368, 'material')
  return i1368
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1372 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1373 = data
  request.r(i1373[0], i1373[1], 0, i1372, 'atlasFile')
  var i1375 = i1373[2]
  var i1374 = []
  for(var i = 0; i < i1375.length; i += 2) {
  request.r(i1375[i + 0], i1375[i + 1], 2, i1374, '')
  }
  i1372.materials = i1374
  i1372.textureLoadingMode = i1373[3]
  request.r(i1373[4], i1373[5], 0, i1372, 'onDemandTextureLoader')
  return i1372
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1378 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1379 = data
  i1378.useSafeMode = !!i1379[0]
  i1378.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1379[1], i1378.safeModeOptions)
  i1378.timeScale = i1379[2]
  i1378.unscaledTimeScale = i1379[3]
  i1378.useSmoothDeltaTime = !!i1379[4]
  i1378.maxSmoothUnscaledTime = i1379[5]
  i1378.rewindCallbackMode = i1379[6]
  i1378.showUnityEditorReport = !!i1379[7]
  i1378.logBehaviour = i1379[8]
  i1378.drawGizmos = !!i1379[9]
  i1378.defaultRecyclable = !!i1379[10]
  i1378.defaultAutoPlay = i1379[11]
  i1378.defaultUpdateType = i1379[12]
  i1378.defaultTimeScaleIndependent = !!i1379[13]
  i1378.defaultEaseType = i1379[14]
  i1378.defaultEaseOvershootOrAmplitude = i1379[15]
  i1378.defaultEasePeriod = i1379[16]
  i1378.defaultAutoKill = !!i1379[17]
  i1378.defaultLoopType = i1379[18]
  i1378.debugMode = !!i1379[19]
  i1378.debugStoreTargetId = !!i1379[20]
  i1378.showPreviewPanel = !!i1379[21]
  i1378.storeSettingsLocation = i1379[22]
  i1378.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1379[23], i1378.modules)
  i1378.createASMDEF = !!i1379[24]
  i1378.showPlayingTweens = !!i1379[25]
  i1378.showPausedTweens = !!i1379[26]
  return i1378
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1380 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1381 = data
  i1380.logBehaviour = i1381[0]
  i1380.nestedTweenFailureBehaviour = i1381[1]
  return i1380
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1382 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1383 = data
  i1382.showPanel = !!i1383[0]
  i1382.audioEnabled = !!i1383[1]
  i1382.physicsEnabled = !!i1383[2]
  i1382.physics2DEnabled = !!i1383[3]
  i1382.spriteEnabled = !!i1383[4]
  i1382.uiEnabled = !!i1383[5]
  i1382.textMeshProEnabled = !!i1383[6]
  i1382.tk2DEnabled = !!i1383[7]
  i1382.deAudioEnabled = !!i1383[8]
  i1382.deUnityExtendedEnabled = !!i1383[9]
  i1382.epoOutlineEnabled = !!i1383[10]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1385 = data
  var i1387 = i1385[0]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1387[i + 0]) );
  }
  i1384.files = i1386
  i1384.componentToPrefabIds = i1385[1]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1391 = data
  i1390.path = i1391[0]
  request.r(i1391[1], i1391[2], 0, i1390, 'unityObject')
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1393 = data
  var i1395 = i1393[0]
  var i1394 = []
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1395[i + 0]) );
  }
  i1392.scriptsExecutionOrder = i1394
  var i1397 = i1393[1]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1397[i + 0]) );
  }
  i1392.sortingLayers = i1396
  var i1399 = i1393[2]
  var i1398 = []
  for(var i = 0; i < i1399.length; i += 1) {
    i1398.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1399[i + 0]) );
  }
  i1392.cullingLayers = i1398
  i1392.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1393[3], i1392.timeSettings)
  i1392.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1393[4], i1392.physicsSettings)
  i1392.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1393[5], i1392.physics2DSettings)
  i1392.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1393[6], i1392.qualitySettings)
  i1392.enableRealtimeShadows = !!i1393[7]
  i1392.enableAutoInstancing = !!i1393[8]
  i1392.enableStaticBatching = !!i1393[9]
  i1392.enableDynamicBatching = !!i1393[10]
  i1392.usePreservativeDynamicBatching = !!i1393[11]
  i1392.lightmapEncodingQuality = i1393[12]
  i1392.desiredColorSpace = i1393[13]
  var i1401 = i1393[14]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( i1401[i + 0] );
  }
  i1392.allTags = i1400
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1405 = data
  i1404.name = i1405[0]
  i1404.value = i1405[1]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1409 = data
  i1408.id = i1409[0]
  i1408.name = i1409[1]
  i1408.value = i1409[2]
  return i1408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1413 = data
  i1412.id = i1413[0]
  i1412.name = i1413[1]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1415 = data
  i1414.fixedDeltaTime = i1415[0]
  i1414.maximumDeltaTime = i1415[1]
  i1414.timeScale = i1415[2]
  i1414.maximumParticleTimestep = i1415[3]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1417 = data
  i1416.gravity = new pc.Vec3( i1417[0], i1417[1], i1417[2] )
  i1416.defaultSolverIterations = i1417[3]
  i1416.bounceThreshold = i1417[4]
  i1416.autoSyncTransforms = !!i1417[5]
  i1416.autoSimulation = !!i1417[6]
  var i1419 = i1417[7]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1419[i + 0]) );
  }
  i1416.collisionMatrix = i1418
  return i1416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1423 = data
  i1422.enabled = !!i1423[0]
  i1422.layerId = i1423[1]
  i1422.otherLayerId = i1423[2]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1425 = data
  request.r(i1425[0], i1425[1], 0, i1424, 'material')
  i1424.gravity = new pc.Vec2( i1425[2], i1425[3] )
  i1424.positionIterations = i1425[4]
  i1424.velocityIterations = i1425[5]
  i1424.velocityThreshold = i1425[6]
  i1424.maxLinearCorrection = i1425[7]
  i1424.maxAngularCorrection = i1425[8]
  i1424.maxTranslationSpeed = i1425[9]
  i1424.maxRotationSpeed = i1425[10]
  i1424.baumgarteScale = i1425[11]
  i1424.baumgarteTOIScale = i1425[12]
  i1424.timeToSleep = i1425[13]
  i1424.linearSleepTolerance = i1425[14]
  i1424.angularSleepTolerance = i1425[15]
  i1424.defaultContactOffset = i1425[16]
  i1424.autoSimulation = !!i1425[17]
  i1424.queriesHitTriggers = !!i1425[18]
  i1424.queriesStartInColliders = !!i1425[19]
  i1424.callbacksOnDisable = !!i1425[20]
  i1424.reuseCollisionCallbacks = !!i1425[21]
  i1424.autoSyncTransforms = !!i1425[22]
  var i1427 = i1425[23]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1427[i + 0]) );
  }
  i1424.collisionMatrix = i1426
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1431 = data
  i1430.enabled = !!i1431[0]
  i1430.layerId = i1431[1]
  i1430.otherLayerId = i1431[2]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1433 = data
  var i1435 = i1433[0]
  var i1434 = []
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1435[i + 0]) );
  }
  i1432.qualityLevels = i1434
  var i1437 = i1433[1]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( i1437[i + 0] );
  }
  i1432.names = i1436
  i1432.shadows = i1433[2]
  i1432.anisotropicFiltering = i1433[3]
  i1432.antiAliasing = i1433[4]
  i1432.lodBias = i1433[5]
  i1432.shadowCascades = i1433[6]
  i1432.shadowDistance = i1433[7]
  i1432.shadowmaskMode = i1433[8]
  i1432.shadowProjection = i1433[9]
  i1432.shadowResolution = i1433[10]
  i1432.softParticles = !!i1433[11]
  i1432.softVegetation = !!i1433[12]
  i1432.activeColorSpace = i1433[13]
  i1432.desiredColorSpace = i1433[14]
  i1432.masterTextureLimit = i1433[15]
  i1432.maxQueuedFrames = i1433[16]
  i1432.particleRaycastBudget = i1433[17]
  i1432.pixelLightCount = i1433[18]
  i1432.realtimeReflectionProbes = !!i1433[19]
  i1432.shadowCascade2Split = i1433[20]
  i1432.shadowCascade4Split = new pc.Vec3( i1433[21], i1433[22], i1433[23] )
  i1432.streamingMipmapsActive = !!i1433[24]
  i1432.vSyncCount = i1433[25]
  i1432.asyncUploadBufferSize = i1433[26]
  i1432.asyncUploadTimeSlice = i1433[27]
  i1432.billboardsFaceCameraPosition = !!i1433[28]
  i1432.shadowNearPlaneOffset = i1433[29]
  i1432.streamingMipmapsMemoryBudget = i1433[30]
  i1432.maximumLODLevel = i1433[31]
  i1432.streamingMipmapsAddAllCameras = !!i1433[32]
  i1432.streamingMipmapsMaxLevelReduction = i1433[33]
  i1432.streamingMipmapsRenderersPerFrame = i1433[34]
  i1432.resolutionScalingFixedDPIFactor = i1433[35]
  i1432.streamingMipmapsMaxFileIORequests = i1433[36]
  i1432.currentQualityLevel = i1433[37]
  return i1432
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[21],"73":[74],"75":[7],"76":[11,7],"77":[68],"21":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","FocusGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "126.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V02_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1937";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4876";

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

Deserializers.buildID = "9257afeb-6389-4912-b095-a5b4acdc40e6";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

