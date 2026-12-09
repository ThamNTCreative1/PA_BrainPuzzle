var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1050 = root || request.c( 'UnityEngine.JointSpring' )
  var i1051 = data
  i1050.spring = i1051[0]
  i1050.damper = i1051[1]
  i1050.targetPosition = i1051[2]
  return i1050
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1052 = root || request.c( 'UnityEngine.JointMotor' )
  var i1053 = data
  i1052.m_TargetVelocity = i1053[0]
  i1052.m_Force = i1053[1]
  i1052.m_FreeSpin = i1053[2]
  return i1052
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1054 = root || request.c( 'UnityEngine.JointLimits' )
  var i1055 = data
  i1054.m_Min = i1055[0]
  i1054.m_Max = i1055[1]
  i1054.m_Bounciness = i1055[2]
  i1054.m_BounceMinVelocity = i1055[3]
  i1054.m_ContactDistance = i1055[4]
  i1054.minBounce = i1055[5]
  i1054.maxBounce = i1055[6]
  return i1054
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1056 = root || request.c( 'UnityEngine.JointDrive' )
  var i1057 = data
  i1056.m_PositionSpring = i1057[0]
  i1056.m_PositionDamper = i1057[1]
  i1056.m_MaximumForce = i1057[2]
  i1056.m_UseAcceleration = i1057[3]
  return i1056
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1058 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1059 = data
  i1058.m_Spring = i1059[0]
  i1058.m_Damper = i1059[1]
  return i1058
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1060 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1061 = data
  i1060.m_Limit = i1061[0]
  i1060.m_Bounciness = i1061[1]
  i1060.m_ContactDistance = i1061[2]
  return i1060
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1062 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1063 = data
  i1062.m_ExtremumSlip = i1063[0]
  i1062.m_ExtremumValue = i1063[1]
  i1062.m_AsymptoteSlip = i1063[2]
  i1062.m_AsymptoteValue = i1063[3]
  i1062.m_Stiffness = i1063[4]
  return i1062
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1064 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1065 = data
  i1064.m_LowerAngle = i1065[0]
  i1064.m_UpperAngle = i1065[1]
  return i1064
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1066 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1067 = data
  i1066.m_MotorSpeed = i1067[0]
  i1066.m_MaximumMotorTorque = i1067[1]
  return i1066
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1068 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1069 = data
  i1068.m_DampingRatio = i1069[0]
  i1068.m_Frequency = i1069[1]
  i1068.m_Angle = i1069[2]
  return i1068
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1070 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1071 = data
  i1070.m_LowerTranslation = i1071[0]
  i1070.m_UpperTranslation = i1071[1]
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1073 = data
  i1072.name = i1073[0]
  i1072.width = i1073[1]
  i1072.height = i1073[2]
  i1072.mipmapCount = i1073[3]
  i1072.anisoLevel = i1073[4]
  i1072.filterMode = i1073[5]
  i1072.hdr = !!i1073[6]
  i1072.format = i1073[7]
  i1072.wrapMode = i1073[8]
  i1072.alphaIsTransparency = !!i1073[9]
  i1072.alphaSource = i1073[10]
  i1072.graphicsFormat = i1073[11]
  i1072.sRGBTexture = !!i1073[12]
  i1072.desiredColorSpace = i1073[13]
  i1072.wrapU = i1073[14]
  i1072.wrapV = i1073[15]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1074 = root || new pc.UnityMaterial()
  var i1075 = data
  i1074.name = i1075[0]
  request.r(i1075[1], i1075[2], 0, i1074, 'shader')
  i1074.renderQueue = i1075[3]
  i1074.enableInstancing = !!i1075[4]
  var i1077 = i1075[5]
  var i1076 = []
  for(var i = 0; i < i1077.length; i += 1) {
    i1076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1077[i + 0]) );
  }
  i1074.floatParameters = i1076
  var i1079 = i1075[6]
  var i1078 = []
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1079[i + 0]) );
  }
  i1074.colorParameters = i1078
  var i1081 = i1075[7]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 1) {
    i1080.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1081[i + 0]) );
  }
  i1074.vectorParameters = i1080
  var i1083 = i1075[8]
  var i1082 = []
  for(var i = 0; i < i1083.length; i += 1) {
    i1082.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1083[i + 0]) );
  }
  i1074.textureParameters = i1082
  var i1085 = i1075[9]
  var i1084 = []
  for(var i = 0; i < i1085.length; i += 1) {
    i1084.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1085[i + 0]) );
  }
  i1074.materialFlags = i1084
  return i1074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1089 = data
  i1088.name = i1089[0]
  i1088.value = i1089[1]
  return i1088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1093 = data
  i1092.name = i1093[0]
  i1092.value = new pc.Color(i1093[1], i1093[2], i1093[3], i1093[4])
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1097 = data
  i1096.name = i1097[0]
  i1096.value = new pc.Vec4( i1097[1], i1097[2], i1097[3], i1097[4] )
  return i1096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1101 = data
  i1100.name = i1101[0]
  request.r(i1101[1], i1101[2], 0, i1100, 'value')
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1105 = data
  i1104.name = i1105[0]
  i1104.enabled = !!i1105[1]
  return i1104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1107 = data
  i1106.name = i1107[0]
  i1106.index = i1107[1]
  i1106.startup = !!i1107[2]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1109 = data
  i1108.aspect = i1109[0]
  i1108.orthographic = !!i1109[1]
  i1108.orthographicSize = i1109[2]
  i1108.backgroundColor = new pc.Color(i1109[3], i1109[4], i1109[5], i1109[6])
  i1108.nearClipPlane = i1109[7]
  i1108.farClipPlane = i1109[8]
  i1108.fieldOfView = i1109[9]
  i1108.depth = i1109[10]
  i1108.clearFlags = i1109[11]
  i1108.cullingMask = i1109[12]
  i1108.rect = i1109[13]
  request.r(i1109[14], i1109[15], 0, i1108, 'targetTexture')
  i1108.usePhysicalProperties = !!i1109[16]
  i1108.focalLength = i1109[17]
  i1108.sensorSize = new pc.Vec2( i1109[18], i1109[19] )
  i1108.lensShift = new pc.Vec2( i1109[20], i1109[21] )
  i1108.gateFit = i1109[22]
  i1108.commandBufferCount = i1109[23]
  i1108.cameraType = i1109[24]
  i1108.enabled = !!i1109[25]
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1111 = data
  i1110.name = i1111[0]
  i1110.tagId = i1111[1]
  i1110.enabled = !!i1111[2]
  i1110.isStatic = !!i1111[3]
  i1110.layer = i1111[4]
  return i1110
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1112 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1113 = data
  request.r(i1113[0], i1113[1], 0, i1112, 'm_FirstSelected')
  i1112.m_sendNavigationEvents = !!i1113[2]
  i1112.m_DragThreshold = i1113[3]
  return i1112
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1114 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1115 = data
  i1114.m_HorizontalAxis = i1115[0]
  i1114.m_VerticalAxis = i1115[1]
  i1114.m_SubmitButton = i1115[2]
  i1114.m_CancelButton = i1115[3]
  i1114.m_InputActionsPerSecond = i1115[4]
  i1114.m_RepeatDelay = i1115[5]
  i1114.m_ForceModuleActive = !!i1115[6]
  i1114.m_SendPointerHoverToParent = !!i1115[7]
  return i1114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1117 = data
  i1116.pivot = new pc.Vec2( i1117[0], i1117[1] )
  i1116.anchorMin = new pc.Vec2( i1117[2], i1117[3] )
  i1116.anchorMax = new pc.Vec2( i1117[4], i1117[5] )
  i1116.sizeDelta = new pc.Vec2( i1117[6], i1117[7] )
  i1116.anchoredPosition3D = new pc.Vec3( i1117[8], i1117[9], i1117[10] )
  i1116.rotation = new pc.Quat(i1117[11], i1117[12], i1117[13], i1117[14])
  i1116.scale = new pc.Vec3( i1117[15], i1117[16], i1117[17] )
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1119 = data
  i1118.planeDistance = i1119[0]
  i1118.referencePixelsPerUnit = i1119[1]
  i1118.isFallbackOverlay = !!i1119[2]
  i1118.renderMode = i1119[3]
  i1118.renderOrder = i1119[4]
  i1118.sortingLayerName = i1119[5]
  i1118.sortingOrder = i1119[6]
  i1118.scaleFactor = i1119[7]
  request.r(i1119[8], i1119[9], 0, i1118, 'worldCamera')
  i1118.overrideSorting = !!i1119[10]
  i1118.pixelPerfect = !!i1119[11]
  i1118.targetDisplay = i1119[12]
  i1118.overridePixelPerfect = !!i1119[13]
  i1118.enabled = !!i1119[14]
  return i1118
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1120 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1121 = data
  i1120.m_UiScaleMode = i1121[0]
  i1120.m_ReferencePixelsPerUnit = i1121[1]
  i1120.m_ScaleFactor = i1121[2]
  i1120.m_ReferenceResolution = new pc.Vec2( i1121[3], i1121[4] )
  i1120.m_ScreenMatchMode = i1121[5]
  i1120.m_MatchWidthOrHeight = i1121[6]
  i1120.m_PhysicalUnit = i1121[7]
  i1120.m_FallbackScreenDPI = i1121[8]
  i1120.m_DefaultSpriteDPI = i1121[9]
  i1120.m_DynamicPixelsPerUnit = i1121[10]
  i1120.m_PresetInfoIsWorld = !!i1121[11]
  return i1120
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1122 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1123 = data
  i1122.m_IgnoreReversedGraphics = !!i1123[0]
  i1122.m_BlockingObjects = i1123[1]
  i1122.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1123[2] )
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1124 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1125 = data
  i1124.cullTransparentMesh = !!i1125[0]
  return i1124
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1126 = root || request.c( 'UnityEngine.UI.Image' )
  var i1127 = data
  request.r(i1127[0], i1127[1], 0, i1126, 'm_Sprite')
  i1126.m_Type = i1127[2]
  i1126.m_PreserveAspect = !!i1127[3]
  i1126.m_FillCenter = !!i1127[4]
  i1126.m_FillMethod = i1127[5]
  i1126.m_FillAmount = i1127[6]
  i1126.m_FillClockwise = !!i1127[7]
  i1126.m_FillOrigin = i1127[8]
  i1126.m_UseSpriteMesh = !!i1127[9]
  i1126.m_PixelsPerUnitMultiplier = i1127[10]
  request.r(i1127[11], i1127[12], 0, i1126, 'm_Material')
  i1126.m_Maskable = !!i1127[13]
  i1126.m_Color = new pc.Color(i1127[14], i1127[15], i1127[16], i1127[17])
  i1126.m_RaycastTarget = !!i1127[18]
  i1126.m_RaycastPadding = new pc.Vec4( i1127[19], i1127[20], i1127[21], i1127[22] )
  return i1126
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1128 = root || request.c( 'UnityEngine.UI.Text' )
  var i1129 = data
  i1128.m_FontData = request.d('UnityEngine.UI.FontData', i1129[0], i1128.m_FontData)
  i1128.m_Text = i1129[1]
  request.r(i1129[2], i1129[3], 0, i1128, 'm_Material')
  i1128.m_Maskable = !!i1129[4]
  i1128.m_Color = new pc.Color(i1129[5], i1129[6], i1129[7], i1129[8])
  i1128.m_RaycastTarget = !!i1129[9]
  i1128.m_RaycastPadding = new pc.Vec4( i1129[10], i1129[11], i1129[12], i1129[13] )
  return i1128
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1130 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1131 = data
  request.r(i1131[0], i1131[1], 0, i1130, 'm_Font')
  i1130.m_FontSize = i1131[2]
  i1130.m_FontStyle = i1131[3]
  i1130.m_BestFit = !!i1131[4]
  i1130.m_MinSize = i1131[5]
  i1130.m_MaxSize = i1131[6]
  i1130.m_Alignment = i1131[7]
  i1130.m_AlignByGeometry = !!i1131[8]
  i1130.m_RichText = !!i1131[9]
  i1130.m_HorizontalOverflow = i1131[10]
  i1130.m_VerticalOverflow = i1131[11]
  i1130.m_LineSpacing = i1131[12]
  return i1130
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1132 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1133 = data
  request.r(i1133[0], i1133[1], 0, i1132, 'm_FillRect')
  request.r(i1133[2], i1133[3], 0, i1132, 'm_HandleRect')
  i1132.m_Direction = i1133[4]
  i1132.m_MinValue = i1133[5]
  i1132.m_MaxValue = i1133[6]
  i1132.m_WholeNumbers = !!i1133[7]
  i1132.m_Value = i1133[8]
  i1132.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1133[9], i1132.m_OnValueChanged)
  i1132.m_Navigation = request.d('UnityEngine.UI.Navigation', i1133[10], i1132.m_Navigation)
  i1132.m_Transition = i1133[11]
  i1132.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1133[12], i1132.m_Colors)
  i1132.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1133[13], i1132.m_SpriteState)
  i1132.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1133[14], i1132.m_AnimationTriggers)
  i1132.m_Interactable = !!i1133[15]
  request.r(i1133[16], i1133[17], 0, i1132, 'm_TargetGraphic')
  return i1132
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1134 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1135 = data
  i1134.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1135[0], i1134.m_PersistentCalls)
  return i1134
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1136 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1137 = data
  var i1139 = i1137[0]
  var i1138 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1139.length; i += 1) {
    i1138.add(request.d('UnityEngine.Events.PersistentCall', i1139[i + 0]));
  }
  i1136.m_Calls = i1138
  return i1136
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1143 = data
  request.r(i1143[0], i1143[1], 0, i1142, 'm_Target')
  i1142.m_TargetAssemblyTypeName = i1143[2]
  i1142.m_MethodName = i1143[3]
  i1142.m_Mode = i1143[4]
  i1142.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1143[5], i1142.m_Arguments)
  i1142.m_CallState = i1143[6]
  return i1142
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1144 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1145 = data
  i1144.m_Mode = i1145[0]
  i1144.m_WrapAround = !!i1145[1]
  request.r(i1145[2], i1145[3], 0, i1144, 'm_SelectOnUp')
  request.r(i1145[4], i1145[5], 0, i1144, 'm_SelectOnDown')
  request.r(i1145[6], i1145[7], 0, i1144, 'm_SelectOnLeft')
  request.r(i1145[8], i1145[9], 0, i1144, 'm_SelectOnRight')
  return i1144
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1146 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1147 = data
  i1146.m_NormalColor = new pc.Color(i1147[0], i1147[1], i1147[2], i1147[3])
  i1146.m_HighlightedColor = new pc.Color(i1147[4], i1147[5], i1147[6], i1147[7])
  i1146.m_PressedColor = new pc.Color(i1147[8], i1147[9], i1147[10], i1147[11])
  i1146.m_SelectedColor = new pc.Color(i1147[12], i1147[13], i1147[14], i1147[15])
  i1146.m_DisabledColor = new pc.Color(i1147[16], i1147[17], i1147[18], i1147[19])
  i1146.m_ColorMultiplier = i1147[20]
  i1146.m_FadeDuration = i1147[21]
  return i1146
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1148 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1149 = data
  request.r(i1149[0], i1149[1], 0, i1148, 'm_HighlightedSprite')
  request.r(i1149[2], i1149[3], 0, i1148, 'm_PressedSprite')
  request.r(i1149[4], i1149[5], 0, i1148, 'm_SelectedSprite')
  request.r(i1149[6], i1149[7], 0, i1148, 'm_DisabledSprite')
  return i1148
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1150 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1151 = data
  i1150.m_NormalTrigger = i1151[0]
  i1150.m_HighlightedTrigger = i1151[1]
  i1150.m_PressedTrigger = i1151[2]
  i1150.m_SelectedTrigger = i1151[3]
  i1150.m_DisabledTrigger = i1151[4]
  return i1150
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1152 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1153 = data
  i1152.m_ShowMaskGraphic = !!i1153[0]
  return i1152
}

Deserializers["CrushGameController"] = function (request, data, root) {
  var i1154 = root || request.c( 'CrushGameController' )
  var i1155 = data
  request.r(i1155[0], i1155[1], 0, i1154, 'LevelRoot')
  request.r(i1155[2], i1155[3], 0, i1154, 'DragLayer')
  var i1157 = i1155[4]
  var i1156 = new (System.Collections.Generic.List$1(Bridge.ns('CrushItem')))
  for(var i = 0; i < i1157.length; i += 1) {
    i1156.add(request.d('CrushItem', i1157[i + 0]));
  }
  i1154.Items = i1156
  i1154.ReactLockTime = i1155[5]
  i1154.ReturnTime = i1155[6]
  request.r(i1155[7], i1155[8], 0, i1154, 'Minjun')
  request.r(i1155[9], i1155[10], 0, i1154, 'Lee')
  request.r(i1155[11], i1155[12], 0, i1154, 'SleepyBoy')
  request.r(i1155[13], i1155[14], 0, i1154, 'CurrentStepText')
  request.r(i1155[15], i1155[16], 0, i1154, 'MaxStepText')
  request.r(i1155[17], i1155[18], 0, i1154, 'Slider')
  i1154.FillSliderByProgress = !!i1155[19]
  request.r(i1155[20], i1155[21], 0, i1154, 'WinFrame')
  request.r(i1155[22], i1155[23], 0, i1154, 'FailFrame')
  i1154.FailDelay = i1155[24]
  request.r(i1155[25], i1155[26], 0, i1154, 'HintButton')
  request.r(i1155[27], i1155[28], 0, i1154, 'HintCountText')
  i1154.HintCount = i1155[29]
  request.r(i1155[30], i1155[31], 0, i1154, 'Hand')
  i1154.TutorialItemIndex = i1155[32]
  request.r(i1155[33], i1155[34], 0, i1154, 'DefaultPickupSfx')
  i1154.ComicBlockTime = i1155[35]
  i1154.ComicChatDelays = i1155[36]
  i1154.ComicBgFade = i1155[37]
  i1154.ComicChatPop = i1155[38]
  i1154.ComicEndDelay = i1155[39]
  return i1154
}

Deserializers["CrushItem"] = function (request, data, root) {
  var i1160 = root || request.c( 'CrushItem' )
  var i1161 = data
  i1160.Name = i1161[0]
  i1160.IsTap = !!i1161[1]
  request.r(i1161[2], i1161[3], 0, i1160, 'Drag')
  request.r(i1161[4], i1161[5], 0, i1160, 'DragImage')
  request.r(i1161[6], i1161[7], 0, i1160, 'Target')
  request.r(i1161[8], i1161[9], 0, i1160, 'HideWhileDrag')
  request.r(i1161[10], i1161[11], 0, i1160, 'PickupSkeleton')
  i1160.PickupAnim = i1161[12]
  i1160.RestoreAnim = i1161[13]
  request.r(i1161[14], i1161[15], 0, i1160, 'SlotSkeleton')
  i1160.SlotName = i1161[16]
  var i1163 = i1161[17]
  var i1162 = new (System.Collections.Generic.List$1(Bridge.ns('CrushSfx')))
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.add(request.d('CrushSfx', i1163[i + 0]));
  }
  i1160.PickupSfx = i1162
  i1160.MinjunAnim = i1161[18]
  i1160.MinjunAnimTime = i1161[19]
  i1160.LeeLaugh = !!i1161[20]
  i1160.BoyWake = !!i1161[21]
  i1160.LeeFinalAnim = i1161[22]
  var i1165 = i1161[23]
  var i1164 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1165.length; i += 2) {
  request.r(i1165[i + 0], i1165[i + 1], 1, i1164, '')
  }
  i1160.EnableOnDone = i1164
  var i1167 = i1161[24]
  var i1166 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1167.length; i += 2) {
  request.r(i1167[i + 0], i1167[i + 1], 1, i1166, '')
  }
  i1160.DisableOnDone = i1166
  var i1169 = i1161[25]
  var i1168 = new (System.Collections.Generic.List$1(Bridge.ns('CrushSfx')))
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.add(request.d('CrushSfx', i1169[i + 0]));
  }
  i1160.DoneSfx = i1168
  return i1160
}

Deserializers["CrushSfx"] = function (request, data, root) {
  var i1172 = root || request.c( 'CrushSfx' )
  var i1173 = data
  request.r(i1173[0], i1173[1], 0, i1172, 'Clip')
  i1172.Delay = i1173[2]
  return i1172
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1176 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1177 = data
  request.r(i1177[0], i1177[1], 0, i1176, 'skeletonDataAsset')
  request.r(i1177[2], i1177[3], 0, i1176, 'additiveMaterial')
  request.r(i1177[4], i1177[5], 0, i1176, 'multiplyMaterial')
  request.r(i1177[6], i1177[7], 0, i1176, 'screenMaterial')
  i1176.forceAdditiveMaterial = !!i1177[8]
  i1176.initialSkinName = i1177[9]
  i1176.initialFlipX = !!i1177[10]
  i1176.initialFlipY = !!i1177[11]
  i1176.startingAnimation = i1177[12]
  i1176.startingLoop = !!i1177[13]
  i1176.timeScale = i1177[14]
  i1176.freeze = !!i1177[15]
  i1176.layoutScaleMode = i1177[16]
  i1176.updateWhenInvisible = i1177[17]
  i1176.allowMultipleCanvasRenderers = !!i1177[18]
  var i1179 = i1177[19]
  var i1178 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1179.length; i += 2) {
  request.r(i1179[i + 0], i1179[i + 1], 1, i1178, '')
  }
  i1176.canvasRenderers = i1178
  i1176.enableSeparatorSlots = !!i1177[20]
  i1176.updateSeparatorPartLocation = !!i1177[21]
  i1176.updateSeparatorPartScale = !!i1177[22]
  i1176.disableMeshAssignmentOnOverride = !!i1177[23]
  i1176.m_SkeletonColor = new pc.Color(i1177[24], i1177[25], i1177[26], i1177[27])
  i1176.referenceSize = new pc.Vec2( i1177[28], i1177[29] )
  i1176.pivotOffset = new pc.Vec2( i1177[30], i1177[31] )
  i1176.referenceScale = i1177[32]
  i1176.layoutScale = i1177[33]
  i1176.rectTransformSize = new pc.Vec2( i1177[34], i1177[35] )
  i1176.editReferenceRect = !!i1177[36]
  var i1181 = i1177[37]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.push( i1181[i + 0] );
  }
  i1176.separatorSlotNames = i1180
  var i1183 = i1177[38]
  var i1182 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1183.length; i += 2) {
  request.r(i1183[i + 0], i1183[i + 1], 1, i1182, '')
  }
  i1176.separatorParts = i1182
  i1176.physicsPositionInheritanceFactor = new pc.Vec2( i1177[39], i1177[40] )
  i1176.physicsRotationInheritanceFactor = i1177[41]
  request.r(i1177[42], i1177[43], 0, i1176, 'physicsMovementRelativeTo')
  i1176.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1177[44], i1176.meshGenerator)
  i1176.updateTiming = i1177[45]
  i1176.unscaledTime = !!i1177[46]
  request.r(i1177[47], i1177[48], 0, i1176, 'm_Material')
  i1176.m_Maskable = !!i1177[49]
  i1176.m_Color = new pc.Color(i1177[50], i1177[51], i1177[52], i1177[53])
  i1176.m_RaycastTarget = !!i1177[54]
  i1176.m_RaycastPadding = new pc.Vec4( i1177[55], i1177[56], i1177[57], i1177[58] )
  return i1176
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1190 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1191 = data
  i1190.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1191[0], i1190.settings)
  return i1190
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1192 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1193 = data
  i1192.useClipping = !!i1193[0]
  i1192.zSpacing = i1193[1]
  i1192.tintBlack = !!i1193[2]
  i1192.canvasGroupCompatible = !!i1193[3]
  i1192.pmaVertexColors = !!i1193[4]
  i1192.addNormals = !!i1193[5]
  i1192.calculateTangents = !!i1193[6]
  i1192.immutableTriangles = !!i1193[7]
  return i1192
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1194 = root || request.c( 'UnityEngine.UI.Button' )
  var i1195 = data
  i1194.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1195[0], i1194.m_OnClick)
  i1194.m_Navigation = request.d('UnityEngine.UI.Navigation', i1195[1], i1194.m_Navigation)
  i1194.m_Transition = i1195[2]
  i1194.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1195[3], i1194.m_Colors)
  i1194.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1195[4], i1194.m_SpriteState)
  i1194.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1195[5], i1194.m_AnimationTriggers)
  i1194.m_Interactable = !!i1195[6]
  request.r(i1195[7], i1195[8], 0, i1194, 'm_TargetGraphic')
  return i1194
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1196 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1197 = data
  i1196.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1197[0], i1196.m_PersistentCalls)
  return i1196
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1198 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1199 = data
  i1198.targetIsSelf = !!i1199[0]
  request.r(i1199[1], i1199[2], 0, i1198, 'targetGO')
  i1198.tweenTargetIsTargetGO = !!i1199[3]
  i1198.delay = i1199[4]
  i1198.duration = i1199[5]
  i1198.easeType = i1199[6]
  i1198.easeCurve = new pc.AnimationCurve( { keys_flow: i1199[7] } )
  i1198.loopType = i1199[8]
  i1198.loops = i1199[9]
  i1198.id = i1199[10]
  i1198.isRelative = !!i1199[11]
  i1198.isFrom = !!i1199[12]
  i1198.isIndependentUpdate = !!i1199[13]
  i1198.autoKill = !!i1199[14]
  i1198.autoGenerate = !!i1199[15]
  i1198.isActive = !!i1199[16]
  i1198.isValid = !!i1199[17]
  request.r(i1199[18], i1199[19], 0, i1198, 'target')
  i1198.animationType = i1199[20]
  i1198.targetType = i1199[21]
  i1198.forcedTargetType = i1199[22]
  i1198.autoPlay = !!i1199[23]
  i1198.useTargetAsV3 = !!i1199[24]
  i1198.endValueFloat = i1199[25]
  i1198.endValueV3 = new pc.Vec3( i1199[26], i1199[27], i1199[28] )
  i1198.endValueV2 = new pc.Vec2( i1199[29], i1199[30] )
  i1198.endValueColor = new pc.Color(i1199[31], i1199[32], i1199[33], i1199[34])
  i1198.endValueString = i1199[35]
  i1198.endValueRect = UnityEngine.Rect.MinMaxRect(i1199[36], i1199[37], i1199[38], i1199[39])
  request.r(i1199[40], i1199[41], 0, i1198, 'endValueTransform')
  i1198.optionalBool0 = !!i1199[42]
  i1198.optionalBool1 = !!i1199[43]
  i1198.optionalFloat0 = i1199[44]
  i1198.optionalInt0 = i1199[45]
  i1198.optionalRotationMode = i1199[46]
  i1198.optionalScrambleMode = i1199[47]
  i1198.optionalShakeRandomnessMode = i1199[48]
  i1198.optionalString = i1199[49]
  i1198.updateType = i1199[50]
  i1198.isSpeedBased = !!i1199[51]
  i1198.hasOnStart = !!i1199[52]
  i1198.hasOnPlay = !!i1199[53]
  i1198.hasOnUpdate = !!i1199[54]
  i1198.hasOnStepComplete = !!i1199[55]
  i1198.hasOnComplete = !!i1199[56]
  i1198.hasOnTweenCreated = !!i1199[57]
  i1198.hasOnRewind = !!i1199[58]
  i1198.onStart = request.d('UnityEngine.Events.UnityEvent', i1199[59], i1198.onStart)
  i1198.onPlay = request.d('UnityEngine.Events.UnityEvent', i1199[60], i1198.onPlay)
  i1198.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1199[61], i1198.onUpdate)
  i1198.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1199[62], i1198.onStepComplete)
  i1198.onComplete = request.d('UnityEngine.Events.UnityEvent', i1199[63], i1198.onComplete)
  i1198.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1199[64], i1198.onTweenCreated)
  i1198.onRewind = request.d('UnityEngine.Events.UnityEvent', i1199[65], i1198.onRewind)
  return i1198
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1200 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1201 = data
  i1200.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1201[0], i1200.m_PersistentCalls)
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1203 = data
  request.r(i1203[0], i1203[1], 0, i1202, 'clip')
  request.r(i1203[2], i1203[3], 0, i1202, 'outputAudioMixerGroup')
  i1202.playOnAwake = !!i1203[4]
  i1202.loop = !!i1203[5]
  i1202.time = i1203[6]
  i1202.volume = i1203[7]
  i1202.pitch = i1203[8]
  i1202.enabled = !!i1203[9]
  return i1202
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1204 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1205 = data
  request.r(i1205[0], i1205[1], 0, i1204, 'm_ObjectArgument')
  i1204.m_ObjectArgumentAssemblyTypeName = i1205[2]
  i1204.m_IntArgument = i1205[3]
  i1204.m_FloatArgument = i1205[4]
  i1204.m_StringArgument = i1205[5]
  i1204.m_BoolArgument = !!i1205[6]
  return i1204
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1206 = root || request.c( 'LayoutController' )
  var i1207 = data
  request.r(i1207[0], i1207[1], 0, i1206, 'CTA')
  i1206.hide = !!i1207[2]
  return i1206
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1208 = root || request.c( 'AudioController' )
  var i1209 = data
  request.r(i1209[0], i1209[1], 0, i1208, 'BGM')
  request.r(i1209[2], i1209[3], 0, i1208, 'musicSource')
  request.r(i1209[4], i1209[5], 0, i1208, 'SFXPool')
  return i1208
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1210 = root || request.c( 'LunaController' )
  var i1211 = data
  i1210.TimePlay = i1211[0]
  i1210.CountPlay = i1211[1]
  i1210.BGColor = new pc.Color(i1211[2], i1211[3], i1211[4], i1211[5])
  i1210.GameBGColor = new pc.Color(i1211[6], i1211[7], i1211[8], i1211[9])
  i1210.LevelTextColor = new pc.Color(i1211[10], i1211[11], i1211[12], i1211[13])
  i1210.TitleTextColor = new pc.Color(i1211[14], i1211[15], i1211[16], i1211[17])
  i1210.SubBGColor = new pc.Color(i1211[18], i1211[19], i1211[20], i1211[21])
  request.r(i1211[22], i1211[23], 0, i1210, 'time')
  request.r(i1211[24], i1211[25], 0, i1210, 'BGImage')
  request.r(i1211[26], i1211[27], 0, i1210, 'GameBGImage')
  request.r(i1211[28], i1211[29], 0, i1210, 'levelText')
  request.r(i1211[30], i1211[31], 0, i1210, 'titleText')
  request.r(i1211[32], i1211[33], 0, i1210, 'subBG')
  request.r(i1211[34], i1211[35], 0, i1210, 'endCard')
  var i1213 = i1211[36]
  var i1212 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1213.length; i += 2) {
  request.r(i1213[i + 0], i1213[i + 1], 1, i1212, '')
  }
  i1210.CTA = i1212
  i1210.count = i1211[37]
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1217 = data
  i1216.ambientIntensity = i1217[0]
  i1216.reflectionIntensity = i1217[1]
  i1216.ambientMode = i1217[2]
  i1216.ambientLight = new pc.Color(i1217[3], i1217[4], i1217[5], i1217[6])
  i1216.ambientSkyColor = new pc.Color(i1217[7], i1217[8], i1217[9], i1217[10])
  i1216.ambientGroundColor = new pc.Color(i1217[11], i1217[12], i1217[13], i1217[14])
  i1216.ambientEquatorColor = new pc.Color(i1217[15], i1217[16], i1217[17], i1217[18])
  i1216.fogColor = new pc.Color(i1217[19], i1217[20], i1217[21], i1217[22])
  i1216.fogEndDistance = i1217[23]
  i1216.fogStartDistance = i1217[24]
  i1216.fogDensity = i1217[25]
  i1216.fog = !!i1217[26]
  request.r(i1217[27], i1217[28], 0, i1216, 'skybox')
  i1216.fogMode = i1217[29]
  var i1219 = i1217[30]
  var i1218 = []
  for(var i = 0; i < i1219.length; i += 1) {
    i1218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1219[i + 0]) );
  }
  i1216.lightmaps = i1218
  i1216.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1217[31], i1216.lightProbes)
  i1216.lightmapsMode = i1217[32]
  i1216.mixedBakeMode = i1217[33]
  i1216.environmentLightingMode = i1217[34]
  i1216.ambientProbe = new pc.SphericalHarmonicsL2(i1217[35])
  request.r(i1217[36], i1217[37], 0, i1216, 'customReflection')
  request.r(i1217[38], i1217[39], 0, i1216, 'defaultReflection')
  i1216.defaultReflectionMode = i1217[40]
  i1216.defaultReflectionResolution = i1217[41]
  i1216.sunLightObjectId = i1217[42]
  i1216.pixelLightCount = i1217[43]
  i1216.defaultReflectionHDR = !!i1217[44]
  i1216.hasLightDataAsset = !!i1217[45]
  i1216.hasManualGenerate = !!i1217[46]
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1223 = data
  request.r(i1223[0], i1223[1], 0, i1222, 'lightmapColor')
  request.r(i1223[2], i1223[3], 0, i1222, 'lightmapDirection')
  request.r(i1223[4], i1223[5], 0, i1222, 'shadowMask')
  return i1222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1224 = root || new UnityEngine.LightProbes()
  var i1225 = data
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1233 = data
  var i1235 = i1233[0]
  var i1234 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1235.length; i += 1) {
    i1234.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1235[i + 0]));
  }
  i1232.ShaderCompilationErrors = i1234
  i1232.name = i1233[1]
  i1232.guid = i1233[2]
  var i1237 = i1233[3]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( i1237[i + 0] );
  }
  i1232.shaderDefinedKeywords = i1236
  var i1239 = i1233[4]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 1) {
    i1238.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1239[i + 0]) );
  }
  i1232.passes = i1238
  var i1241 = i1233[5]
  var i1240 = []
  for(var i = 0; i < i1241.length; i += 1) {
    i1240.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1241[i + 0]) );
  }
  i1232.usePasses = i1240
  var i1243 = i1233[6]
  var i1242 = []
  for(var i = 0; i < i1243.length; i += 1) {
    i1242.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1243[i + 0]) );
  }
  i1232.defaultParameterValues = i1242
  request.r(i1233[7], i1233[8], 0, i1232, 'unityFallbackShader')
  i1232.readDepth = !!i1233[9]
  i1232.hasDepthOnlyPass = !!i1233[10]
  i1232.isCreatedByShaderGraph = !!i1233[11]
  i1232.disableBatching = !!i1233[12]
  i1232.compiled = !!i1233[13]
  return i1232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1247 = data
  i1246.shaderName = i1247[0]
  i1246.errorMessage = i1247[1]
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1250 = root || new pc.UnityShaderPass()
  var i1251 = data
  i1250.id = i1251[0]
  i1250.subShaderIndex = i1251[1]
  i1250.name = i1251[2]
  i1250.passType = i1251[3]
  i1250.grabPassTextureName = i1251[4]
  i1250.usePass = !!i1251[5]
  i1250.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[6], i1250.zTest)
  i1250.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[7], i1250.zWrite)
  i1250.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[8], i1250.culling)
  i1250.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1251[9], i1250.blending)
  i1250.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1251[10], i1250.alphaBlending)
  i1250.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[11], i1250.colorWriteMask)
  i1250.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[12], i1250.offsetUnits)
  i1250.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[13], i1250.offsetFactor)
  i1250.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[14], i1250.stencilRef)
  i1250.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[15], i1250.stencilReadMask)
  i1250.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1251[16], i1250.stencilWriteMask)
  i1250.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1251[17], i1250.stencilOp)
  i1250.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1251[18], i1250.stencilOpFront)
  i1250.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1251[19], i1250.stencilOpBack)
  var i1253 = i1251[20]
  var i1252 = []
  for(var i = 0; i < i1253.length; i += 1) {
    i1252.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1253[i + 0]) );
  }
  i1250.tags = i1252
  var i1255 = i1251[21]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( i1255[i + 0] );
  }
  i1250.passDefinedKeywords = i1254
  var i1257 = i1251[22]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1257[i + 0]) );
  }
  i1250.passDefinedKeywordGroups = i1256
  var i1259 = i1251[23]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1259[i + 0]) );
  }
  i1250.variants = i1258
  var i1261 = i1251[24]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1261[i + 0]) );
  }
  i1250.excludedVariants = i1260
  i1250.hasDepthReader = !!i1251[25]
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1263 = data
  i1262.val = i1263[0]
  i1262.name = i1263[1]
  return i1262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1265 = data
  i1264.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1265[0], i1264.src)
  i1264.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1265[1], i1264.dst)
  i1264.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1265[2], i1264.op)
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1267 = data
  i1266.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1267[0], i1266.pass)
  i1266.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1267[1], i1266.fail)
  i1266.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1267[2], i1266.zFail)
  i1266.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1267[3], i1266.comp)
  return i1266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1271 = data
  i1270.name = i1271[0]
  i1270.value = i1271[1]
  return i1270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1275 = data
  var i1277 = i1275[0]
  var i1276 = []
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.push( i1277[i + 0] );
  }
  i1274.keywords = i1276
  i1274.hasDiscard = !!i1275[1]
  return i1274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1281 = data
  i1280.passId = i1281[0]
  i1280.subShaderIndex = i1281[1]
  var i1283 = i1281[2]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.push( i1283[i + 0] );
  }
  i1280.keywords = i1282
  i1280.vertexProgram = i1281[3]
  i1280.fragmentProgram = i1281[4]
  i1280.exportedForWebGl2 = !!i1281[5]
  i1280.readDepth = !!i1281[6]
  return i1280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1287 = data
  request.r(i1287[0], i1287[1], 0, i1286, 'shader')
  i1286.pass = i1287[2]
  return i1286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1291 = data
  i1290.name = i1291[0]
  i1290.type = i1291[1]
  i1290.value = new pc.Vec4( i1291[2], i1291[3], i1291[4], i1291[5] )
  i1290.textureValue = i1291[6]
  i1290.shaderPropertyFlag = i1291[7]
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1293 = data
  i1292.name = i1293[0]
  request.r(i1293[1], i1293[2], 0, i1292, 'texture')
  i1292.aabb = i1293[3]
  i1292.vertices = i1293[4]
  i1292.triangles = i1293[5]
  i1292.textureRect = UnityEngine.Rect.MinMaxRect(i1293[6], i1293[7], i1293[8], i1293[9])
  i1292.packedRect = UnityEngine.Rect.MinMaxRect(i1293[10], i1293[11], i1293[12], i1293[13])
  i1292.border = new pc.Vec4( i1293[14], i1293[15], i1293[16], i1293[17] )
  i1292.transparency = i1293[18]
  i1292.bounds = i1293[19]
  i1292.pixelsPerUnit = i1293[20]
  i1292.textureWidth = i1293[21]
  i1292.textureHeight = i1293[22]
  i1292.nativeSize = new pc.Vec2( i1293[23], i1293[24] )
  i1292.pivot = new pc.Vec2( i1293[25], i1293[26] )
  i1292.textureRectOffset = new pc.Vec2( i1293[27], i1293[28] )
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1295 = data
  i1294.name = i1295[0]
  return i1294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1297 = data
  i1296.name = i1297[0]
  i1296.ascent = i1297[1]
  i1296.originalLineHeight = i1297[2]
  i1296.fontSize = i1297[3]
  var i1299 = i1297[4]
  var i1298 = []
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1299[i + 0]) );
  }
  i1296.characterInfo = i1298
  request.r(i1297[5], i1297[6], 0, i1296, 'texture')
  i1296.originalFontSize = i1297[7]
  return i1296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1303 = data
  i1302.index = i1303[0]
  i1302.advance = i1303[1]
  i1302.bearing = i1303[2]
  i1302.glyphWidth = i1303[3]
  i1302.glyphHeight = i1303[4]
  i1302.minX = i1303[5]
  i1302.maxX = i1303[6]
  i1302.minY = i1303[7]
  i1302.maxY = i1303[8]
  i1302.uvBottomLeftX = i1303[9]
  i1302.uvBottomLeftY = i1303[10]
  i1302.uvBottomRightX = i1303[11]
  i1302.uvBottomRightY = i1303[12]
  i1302.uvTopLeftX = i1303[13]
  i1302.uvTopLeftY = i1303[14]
  i1302.uvTopRightX = i1303[15]
  i1302.uvTopRightY = i1303[16]
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1305 = data
  i1304.name = i1305[0]
  i1304.bytes64 = i1305[1]
  i1304.data = i1305[2]
  return i1304
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1306 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1307 = data
  var i1309 = i1307[0]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 2) {
  request.r(i1309[i + 0], i1309[i + 1], 2, i1308, '')
  }
  i1306.atlasAssets = i1308
  i1306.scale = i1307[1]
  request.r(i1307[2], i1307[3], 0, i1306, 'skeletonJSON')
  i1306.isUpgradingBlendModeMaterials = !!i1307[4]
  i1306.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1307[5], i1306.blendModeMaterials)
  var i1311 = i1307[6]
  var i1310 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1311.length; i += 2) {
  request.r(i1311[i + 0], i1311[i + 1], 1, i1310, '')
  }
  i1306.skeletonDataModifiers = i1310
  var i1313 = i1307[7]
  var i1312 = []
  for(var i = 0; i < i1313.length; i += 1) {
    i1312.push( i1313[i + 0] );
  }
  i1306.fromAnimation = i1312
  var i1315 = i1307[8]
  var i1314 = []
  for(var i = 0; i < i1315.length; i += 1) {
    i1314.push( i1315[i + 0] );
  }
  i1306.toAnimation = i1314
  i1306.duration = i1307[9]
  i1306.defaultMix = i1307[10]
  request.r(i1307[11], i1307[12], 0, i1306, 'controller')
  return i1306
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1318 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1319 = data
  i1318.applyAdditiveMaterial = !!i1319[0]
  var i1321 = i1319[1]
  var i1320 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1321.length; i += 1) {
    i1320.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1321[i + 0]));
  }
  i1318.additiveMaterials = i1320
  var i1323 = i1319[2]
  var i1322 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1323.length; i += 1) {
    i1322.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1323[i + 0]));
  }
  i1318.multiplyMaterials = i1322
  var i1325 = i1319[3]
  var i1324 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1325.length; i += 1) {
    i1324.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1325[i + 0]));
  }
  i1318.screenMaterials = i1324
  i1318.requiresBlendModeMaterials = !!i1319[4]
  return i1318
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1328 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1329 = data
  i1328.pageName = i1329[0]
  request.r(i1329[1], i1329[2], 0, i1328, 'material')
  return i1328
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1332 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1333 = data
  request.r(i1333[0], i1333[1], 0, i1332, 'atlasFile')
  var i1335 = i1333[2]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 2) {
  request.r(i1335[i + 0], i1335[i + 1], 2, i1334, '')
  }
  i1332.materials = i1334
  i1332.textureLoadingMode = i1333[3]
  request.r(i1333[4], i1333[5], 0, i1332, 'onDemandTextureLoader')
  return i1332
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1338 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1339 = data
  i1338.useSafeMode = !!i1339[0]
  i1338.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1339[1], i1338.safeModeOptions)
  i1338.timeScale = i1339[2]
  i1338.unscaledTimeScale = i1339[3]
  i1338.useSmoothDeltaTime = !!i1339[4]
  i1338.maxSmoothUnscaledTime = i1339[5]
  i1338.rewindCallbackMode = i1339[6]
  i1338.showUnityEditorReport = !!i1339[7]
  i1338.logBehaviour = i1339[8]
  i1338.drawGizmos = !!i1339[9]
  i1338.defaultRecyclable = !!i1339[10]
  i1338.defaultAutoPlay = i1339[11]
  i1338.defaultUpdateType = i1339[12]
  i1338.defaultTimeScaleIndependent = !!i1339[13]
  i1338.defaultEaseType = i1339[14]
  i1338.defaultEaseOvershootOrAmplitude = i1339[15]
  i1338.defaultEasePeriod = i1339[16]
  i1338.defaultAutoKill = !!i1339[17]
  i1338.defaultLoopType = i1339[18]
  i1338.debugMode = !!i1339[19]
  i1338.debugStoreTargetId = !!i1339[20]
  i1338.showPreviewPanel = !!i1339[21]
  i1338.storeSettingsLocation = i1339[22]
  i1338.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1339[23], i1338.modules)
  i1338.createASMDEF = !!i1339[24]
  i1338.showPlayingTweens = !!i1339[25]
  i1338.showPausedTweens = !!i1339[26]
  return i1338
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1340 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1341 = data
  i1340.logBehaviour = i1341[0]
  i1340.nestedTweenFailureBehaviour = i1341[1]
  return i1340
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1342 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1343 = data
  i1342.showPanel = !!i1343[0]
  i1342.audioEnabled = !!i1343[1]
  i1342.physicsEnabled = !!i1343[2]
  i1342.physics2DEnabled = !!i1343[3]
  i1342.spriteEnabled = !!i1343[4]
  i1342.uiEnabled = !!i1343[5]
  i1342.textMeshProEnabled = !!i1343[6]
  i1342.tk2DEnabled = !!i1343[7]
  i1342.deAudioEnabled = !!i1343[8]
  i1342.deUnityExtendedEnabled = !!i1343[9]
  i1342.epoOutlineEnabled = !!i1343[10]
  return i1342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1345 = data
  var i1347 = i1345[0]
  var i1346 = []
  for(var i = 0; i < i1347.length; i += 1) {
    i1346.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1347[i + 0]) );
  }
  i1344.files = i1346
  i1344.componentToPrefabIds = i1345[1]
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1351 = data
  i1350.path = i1351[0]
  request.r(i1351[1], i1351[2], 0, i1350, 'unityObject')
  return i1350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1353 = data
  var i1355 = i1353[0]
  var i1354 = []
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1355[i + 0]) );
  }
  i1352.scriptsExecutionOrder = i1354
  var i1357 = i1353[1]
  var i1356 = []
  for(var i = 0; i < i1357.length; i += 1) {
    i1356.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1357[i + 0]) );
  }
  i1352.sortingLayers = i1356
  var i1359 = i1353[2]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1359[i + 0]) );
  }
  i1352.cullingLayers = i1358
  i1352.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1353[3], i1352.timeSettings)
  i1352.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1353[4], i1352.physicsSettings)
  i1352.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1353[5], i1352.physics2DSettings)
  i1352.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1353[6], i1352.qualitySettings)
  i1352.enableRealtimeShadows = !!i1353[7]
  i1352.enableAutoInstancing = !!i1353[8]
  i1352.enableStaticBatching = !!i1353[9]
  i1352.enableDynamicBatching = !!i1353[10]
  i1352.usePreservativeDynamicBatching = !!i1353[11]
  i1352.lightmapEncodingQuality = i1353[12]
  i1352.desiredColorSpace = i1353[13]
  var i1361 = i1353[14]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.push( i1361[i + 0] );
  }
  i1352.allTags = i1360
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1365 = data
  i1364.name = i1365[0]
  i1364.value = i1365[1]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1369 = data
  i1368.id = i1369[0]
  i1368.name = i1369[1]
  i1368.value = i1369[2]
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1373 = data
  i1372.id = i1373[0]
  i1372.name = i1373[1]
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1375 = data
  i1374.fixedDeltaTime = i1375[0]
  i1374.maximumDeltaTime = i1375[1]
  i1374.timeScale = i1375[2]
  i1374.maximumParticleTimestep = i1375[3]
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1377 = data
  i1376.gravity = new pc.Vec3( i1377[0], i1377[1], i1377[2] )
  i1376.defaultSolverIterations = i1377[3]
  i1376.bounceThreshold = i1377[4]
  i1376.autoSyncTransforms = !!i1377[5]
  i1376.autoSimulation = !!i1377[6]
  var i1379 = i1377[7]
  var i1378 = []
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1379[i + 0]) );
  }
  i1376.collisionMatrix = i1378
  return i1376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1383 = data
  i1382.enabled = !!i1383[0]
  i1382.layerId = i1383[1]
  i1382.otherLayerId = i1383[2]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1385 = data
  request.r(i1385[0], i1385[1], 0, i1384, 'material')
  i1384.gravity = new pc.Vec2( i1385[2], i1385[3] )
  i1384.positionIterations = i1385[4]
  i1384.velocityIterations = i1385[5]
  i1384.velocityThreshold = i1385[6]
  i1384.maxLinearCorrection = i1385[7]
  i1384.maxAngularCorrection = i1385[8]
  i1384.maxTranslationSpeed = i1385[9]
  i1384.maxRotationSpeed = i1385[10]
  i1384.baumgarteScale = i1385[11]
  i1384.baumgarteTOIScale = i1385[12]
  i1384.timeToSleep = i1385[13]
  i1384.linearSleepTolerance = i1385[14]
  i1384.angularSleepTolerance = i1385[15]
  i1384.defaultContactOffset = i1385[16]
  i1384.autoSimulation = !!i1385[17]
  i1384.queriesHitTriggers = !!i1385[18]
  i1384.queriesStartInColliders = !!i1385[19]
  i1384.callbacksOnDisable = !!i1385[20]
  i1384.reuseCollisionCallbacks = !!i1385[21]
  i1384.autoSyncTransforms = !!i1385[22]
  var i1387 = i1385[23]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1387[i + 0]) );
  }
  i1384.collisionMatrix = i1386
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1391 = data
  i1390.enabled = !!i1391[0]
  i1390.layerId = i1391[1]
  i1390.otherLayerId = i1391[2]
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1393 = data
  var i1395 = i1393[0]
  var i1394 = []
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1395[i + 0]) );
  }
  i1392.qualityLevels = i1394
  var i1397 = i1393[1]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( i1397[i + 0] );
  }
  i1392.names = i1396
  i1392.shadows = i1393[2]
  i1392.anisotropicFiltering = i1393[3]
  i1392.antiAliasing = i1393[4]
  i1392.lodBias = i1393[5]
  i1392.shadowCascades = i1393[6]
  i1392.shadowDistance = i1393[7]
  i1392.shadowmaskMode = i1393[8]
  i1392.shadowProjection = i1393[9]
  i1392.shadowResolution = i1393[10]
  i1392.softParticles = !!i1393[11]
  i1392.softVegetation = !!i1393[12]
  i1392.activeColorSpace = i1393[13]
  i1392.desiredColorSpace = i1393[14]
  i1392.masterTextureLimit = i1393[15]
  i1392.maxQueuedFrames = i1393[16]
  i1392.particleRaycastBudget = i1393[17]
  i1392.pixelLightCount = i1393[18]
  i1392.realtimeReflectionProbes = !!i1393[19]
  i1392.shadowCascade2Split = i1393[20]
  i1392.shadowCascade4Split = new pc.Vec3( i1393[21], i1393[22], i1393[23] )
  i1392.streamingMipmapsActive = !!i1393[24]
  i1392.vSyncCount = i1393[25]
  i1392.asyncUploadBufferSize = i1393[26]
  i1392.asyncUploadTimeSlice = i1393[27]
  i1392.billboardsFaceCameraPosition = !!i1393[28]
  i1392.shadowNearPlaneOffset = i1393[29]
  i1392.streamingMipmapsMemoryBudget = i1393[30]
  i1392.maximumLODLevel = i1393[31]
  i1392.streamingMipmapsAddAllCameras = !!i1393[32]
  i1392.streamingMipmapsMaxLevelReduction = i1393[33]
  i1392.streamingMipmapsRenderersPerFrame = i1393[34]
  i1392.resolutionScalingFixedDPIFactor = i1393[35]
  i1392.streamingMipmapsMaxFileIORequests = i1393[36]
  i1392.currentQualityLevel = i1393[37]
  return i1392
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[22],"73":[74],"75":[7],"76":[11,7],"77":[68],"22":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","CrushGameController","UnityEngine.GameObject","UnityEngine.AudioClip","Spine.Unity.SkeletonGraphic","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "126.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V01_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1936";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4863";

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

Deserializers.buildID = "a855d9c7-20c3-48c3-b352-a24973f1e322";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

