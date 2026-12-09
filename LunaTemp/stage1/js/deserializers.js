var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2140 = root || request.c( 'UnityEngine.JointSpring' )
  var i2141 = data
  i2140.spring = i2141[0]
  i2140.damper = i2141[1]
  i2140.targetPosition = i2141[2]
  return i2140
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2142 = root || request.c( 'UnityEngine.JointMotor' )
  var i2143 = data
  i2142.m_TargetVelocity = i2143[0]
  i2142.m_Force = i2143[1]
  i2142.m_FreeSpin = i2143[2]
  return i2142
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2144 = root || request.c( 'UnityEngine.JointLimits' )
  var i2145 = data
  i2144.m_Min = i2145[0]
  i2144.m_Max = i2145[1]
  i2144.m_Bounciness = i2145[2]
  i2144.m_BounceMinVelocity = i2145[3]
  i2144.m_ContactDistance = i2145[4]
  i2144.minBounce = i2145[5]
  i2144.maxBounce = i2145[6]
  return i2144
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2146 = root || request.c( 'UnityEngine.JointDrive' )
  var i2147 = data
  i2146.m_PositionSpring = i2147[0]
  i2146.m_PositionDamper = i2147[1]
  i2146.m_MaximumForce = i2147[2]
  i2146.m_UseAcceleration = i2147[3]
  return i2146
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2148 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2149 = data
  i2148.m_Spring = i2149[0]
  i2148.m_Damper = i2149[1]
  return i2148
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2150 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2151 = data
  i2150.m_Limit = i2151[0]
  i2150.m_Bounciness = i2151[1]
  i2150.m_ContactDistance = i2151[2]
  return i2150
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2152 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2153 = data
  i2152.m_ExtremumSlip = i2153[0]
  i2152.m_ExtremumValue = i2153[1]
  i2152.m_AsymptoteSlip = i2153[2]
  i2152.m_AsymptoteValue = i2153[3]
  i2152.m_Stiffness = i2153[4]
  return i2152
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2154 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2155 = data
  i2154.m_LowerAngle = i2155[0]
  i2154.m_UpperAngle = i2155[1]
  return i2154
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2156 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2157 = data
  i2156.m_MotorSpeed = i2157[0]
  i2156.m_MaximumMotorTorque = i2157[1]
  return i2156
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2158 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2159 = data
  i2158.m_DampingRatio = i2159[0]
  i2158.m_Frequency = i2159[1]
  i2158.m_Angle = i2159[2]
  return i2158
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2160 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2161 = data
  i2160.m_LowerTranslation = i2161[0]
  i2160.m_UpperTranslation = i2161[1]
  return i2160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2163 = data
  i2162.name = i2163[0]
  i2162.width = i2163[1]
  i2162.height = i2163[2]
  i2162.mipmapCount = i2163[3]
  i2162.anisoLevel = i2163[4]
  i2162.filterMode = i2163[5]
  i2162.hdr = !!i2163[6]
  i2162.format = i2163[7]
  i2162.wrapMode = i2163[8]
  i2162.alphaIsTransparency = !!i2163[9]
  i2162.alphaSource = i2163[10]
  i2162.graphicsFormat = i2163[11]
  i2162.sRGBTexture = !!i2163[12]
  i2162.desiredColorSpace = i2163[13]
  i2162.wrapU = i2163[14]
  i2162.wrapV = i2163[15]
  return i2162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2164 = root || new pc.UnityMaterial()
  var i2165 = data
  i2164.name = i2165[0]
  request.r(i2165[1], i2165[2], 0, i2164, 'shader')
  i2164.renderQueue = i2165[3]
  i2164.enableInstancing = !!i2165[4]
  var i2167 = i2165[5]
  var i2166 = []
  for(var i = 0; i < i2167.length; i += 1) {
    i2166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2167[i + 0]) );
  }
  i2164.floatParameters = i2166
  var i2169 = i2165[6]
  var i2168 = []
  for(var i = 0; i < i2169.length; i += 1) {
    i2168.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2169[i + 0]) );
  }
  i2164.colorParameters = i2168
  var i2171 = i2165[7]
  var i2170 = []
  for(var i = 0; i < i2171.length; i += 1) {
    i2170.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2171[i + 0]) );
  }
  i2164.vectorParameters = i2170
  var i2173 = i2165[8]
  var i2172 = []
  for(var i = 0; i < i2173.length; i += 1) {
    i2172.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2173[i + 0]) );
  }
  i2164.textureParameters = i2172
  var i2175 = i2165[9]
  var i2174 = []
  for(var i = 0; i < i2175.length; i += 1) {
    i2174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2175[i + 0]) );
  }
  i2164.materialFlags = i2174
  return i2164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2179 = data
  i2178.name = i2179[0]
  i2178.value = i2179[1]
  return i2178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2183 = data
  i2182.name = i2183[0]
  i2182.value = new pc.Color(i2183[1], i2183[2], i2183[3], i2183[4])
  return i2182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2187 = data
  i2186.name = i2187[0]
  i2186.value = new pc.Vec4( i2187[1], i2187[2], i2187[3], i2187[4] )
  return i2186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2191 = data
  i2190.name = i2191[0]
  request.r(i2191[1], i2191[2], 0, i2190, 'value')
  return i2190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2195 = data
  i2194.name = i2195[0]
  i2194.enabled = !!i2195[1]
  return i2194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2197 = data
  i2196.name = i2197[0]
  i2196.index = i2197[1]
  i2196.startup = !!i2197[2]
  return i2196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2199 = data
  i2198.aspect = i2199[0]
  i2198.orthographic = !!i2199[1]
  i2198.orthographicSize = i2199[2]
  i2198.backgroundColor = new pc.Color(i2199[3], i2199[4], i2199[5], i2199[6])
  i2198.nearClipPlane = i2199[7]
  i2198.farClipPlane = i2199[8]
  i2198.fieldOfView = i2199[9]
  i2198.depth = i2199[10]
  i2198.clearFlags = i2199[11]
  i2198.cullingMask = i2199[12]
  i2198.rect = i2199[13]
  request.r(i2199[14], i2199[15], 0, i2198, 'targetTexture')
  i2198.usePhysicalProperties = !!i2199[16]
  i2198.focalLength = i2199[17]
  i2198.sensorSize = new pc.Vec2( i2199[18], i2199[19] )
  i2198.lensShift = new pc.Vec2( i2199[20], i2199[21] )
  i2198.gateFit = i2199[22]
  i2198.commandBufferCount = i2199[23]
  i2198.cameraType = i2199[24]
  i2198.enabled = !!i2199[25]
  return i2198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2201 = data
  i2200.name = i2201[0]
  i2200.tagId = i2201[1]
  i2200.enabled = !!i2201[2]
  i2200.isStatic = !!i2201[3]
  i2200.layer = i2201[4]
  return i2200
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2202 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2203 = data
  request.r(i2203[0], i2203[1], 0, i2202, 'm_FirstSelected')
  i2202.m_sendNavigationEvents = !!i2203[2]
  i2202.m_DragThreshold = i2203[3]
  return i2202
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2204 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2205 = data
  i2204.m_HorizontalAxis = i2205[0]
  i2204.m_VerticalAxis = i2205[1]
  i2204.m_SubmitButton = i2205[2]
  i2204.m_CancelButton = i2205[3]
  i2204.m_InputActionsPerSecond = i2205[4]
  i2204.m_RepeatDelay = i2205[5]
  i2204.m_ForceModuleActive = !!i2205[6]
  i2204.m_SendPointerHoverToParent = !!i2205[7]
  return i2204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2207 = data
  i2206.pivot = new pc.Vec2( i2207[0], i2207[1] )
  i2206.anchorMin = new pc.Vec2( i2207[2], i2207[3] )
  i2206.anchorMax = new pc.Vec2( i2207[4], i2207[5] )
  i2206.sizeDelta = new pc.Vec2( i2207[6], i2207[7] )
  i2206.anchoredPosition3D = new pc.Vec3( i2207[8], i2207[9], i2207[10] )
  i2206.rotation = new pc.Quat(i2207[11], i2207[12], i2207[13], i2207[14])
  i2206.scale = new pc.Vec3( i2207[15], i2207[16], i2207[17] )
  return i2206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2209 = data
  i2208.planeDistance = i2209[0]
  i2208.referencePixelsPerUnit = i2209[1]
  i2208.isFallbackOverlay = !!i2209[2]
  i2208.renderMode = i2209[3]
  i2208.renderOrder = i2209[4]
  i2208.sortingLayerName = i2209[5]
  i2208.sortingOrder = i2209[6]
  i2208.scaleFactor = i2209[7]
  request.r(i2209[8], i2209[9], 0, i2208, 'worldCamera')
  i2208.overrideSorting = !!i2209[10]
  i2208.pixelPerfect = !!i2209[11]
  i2208.targetDisplay = i2209[12]
  i2208.overridePixelPerfect = !!i2209[13]
  i2208.enabled = !!i2209[14]
  return i2208
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2210 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2211 = data
  i2210.m_UiScaleMode = i2211[0]
  i2210.m_ReferencePixelsPerUnit = i2211[1]
  i2210.m_ScaleFactor = i2211[2]
  i2210.m_ReferenceResolution = new pc.Vec2( i2211[3], i2211[4] )
  i2210.m_ScreenMatchMode = i2211[5]
  i2210.m_MatchWidthOrHeight = i2211[6]
  i2210.m_PhysicalUnit = i2211[7]
  i2210.m_FallbackScreenDPI = i2211[8]
  i2210.m_DefaultSpriteDPI = i2211[9]
  i2210.m_DynamicPixelsPerUnit = i2211[10]
  i2210.m_PresetInfoIsWorld = !!i2211[11]
  return i2210
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2212 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2213 = data
  i2212.m_IgnoreReversedGraphics = !!i2213[0]
  i2212.m_BlockingObjects = i2213[1]
  i2212.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2213[2] )
  return i2212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2215 = data
  i2214.cullTransparentMesh = !!i2215[0]
  return i2214
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2216 = root || request.c( 'UnityEngine.UI.Image' )
  var i2217 = data
  request.r(i2217[0], i2217[1], 0, i2216, 'm_Sprite')
  i2216.m_Type = i2217[2]
  i2216.m_PreserveAspect = !!i2217[3]
  i2216.m_FillCenter = !!i2217[4]
  i2216.m_FillMethod = i2217[5]
  i2216.m_FillAmount = i2217[6]
  i2216.m_FillClockwise = !!i2217[7]
  i2216.m_FillOrigin = i2217[8]
  i2216.m_UseSpriteMesh = !!i2217[9]
  i2216.m_PixelsPerUnitMultiplier = i2217[10]
  request.r(i2217[11], i2217[12], 0, i2216, 'm_Material')
  i2216.m_Maskable = !!i2217[13]
  i2216.m_Color = new pc.Color(i2217[14], i2217[15], i2217[16], i2217[17])
  i2216.m_RaycastTarget = !!i2217[18]
  i2216.m_RaycastPadding = new pc.Vec4( i2217[19], i2217[20], i2217[21], i2217[22] )
  return i2216
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2218 = root || request.c( 'UnityEngine.UI.Text' )
  var i2219 = data
  i2218.m_FontData = request.d('UnityEngine.UI.FontData', i2219[0], i2218.m_FontData)
  i2218.m_Text = i2219[1]
  request.r(i2219[2], i2219[3], 0, i2218, 'm_Material')
  i2218.m_Maskable = !!i2219[4]
  i2218.m_Color = new pc.Color(i2219[5], i2219[6], i2219[7], i2219[8])
  i2218.m_RaycastTarget = !!i2219[9]
  i2218.m_RaycastPadding = new pc.Vec4( i2219[10], i2219[11], i2219[12], i2219[13] )
  return i2218
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2220 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2221 = data
  request.r(i2221[0], i2221[1], 0, i2220, 'm_Font')
  i2220.m_FontSize = i2221[2]
  i2220.m_FontStyle = i2221[3]
  i2220.m_BestFit = !!i2221[4]
  i2220.m_MinSize = i2221[5]
  i2220.m_MaxSize = i2221[6]
  i2220.m_Alignment = i2221[7]
  i2220.m_AlignByGeometry = !!i2221[8]
  i2220.m_RichText = !!i2221[9]
  i2220.m_HorizontalOverflow = i2221[10]
  i2220.m_VerticalOverflow = i2221[11]
  i2220.m_LineSpacing = i2221[12]
  return i2220
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i2222 = root || request.c( 'UnityEngine.UI.Slider' )
  var i2223 = data
  request.r(i2223[0], i2223[1], 0, i2222, 'm_FillRect')
  request.r(i2223[2], i2223[3], 0, i2222, 'm_HandleRect')
  i2222.m_Direction = i2223[4]
  i2222.m_MinValue = i2223[5]
  i2222.m_MaxValue = i2223[6]
  i2222.m_WholeNumbers = !!i2223[7]
  i2222.m_Value = i2223[8]
  i2222.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i2223[9], i2222.m_OnValueChanged)
  i2222.m_Navigation = request.d('UnityEngine.UI.Navigation', i2223[10], i2222.m_Navigation)
  i2222.m_Transition = i2223[11]
  i2222.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2223[12], i2222.m_Colors)
  i2222.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2223[13], i2222.m_SpriteState)
  i2222.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2223[14], i2222.m_AnimationTriggers)
  i2222.m_Interactable = !!i2223[15]
  request.r(i2223[16], i2223[17], 0, i2222, 'm_TargetGraphic')
  return i2222
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i2224 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i2225 = data
  i2224.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2225[0], i2224.m_PersistentCalls)
  return i2224
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2226 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2227 = data
  var i2229 = i2227[0]
  var i2228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2229.length; i += 1) {
    i2228.add(request.d('UnityEngine.Events.PersistentCall', i2229[i + 0]));
  }
  i2226.m_Calls = i2228
  return i2226
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2232 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2233 = data
  request.r(i2233[0], i2233[1], 0, i2232, 'm_Target')
  i2232.m_TargetAssemblyTypeName = i2233[2]
  i2232.m_MethodName = i2233[3]
  i2232.m_Mode = i2233[4]
  i2232.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2233[5], i2232.m_Arguments)
  i2232.m_CallState = i2233[6]
  return i2232
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2234 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2235 = data
  i2234.m_Mode = i2235[0]
  i2234.m_WrapAround = !!i2235[1]
  request.r(i2235[2], i2235[3], 0, i2234, 'm_SelectOnUp')
  request.r(i2235[4], i2235[5], 0, i2234, 'm_SelectOnDown')
  request.r(i2235[6], i2235[7], 0, i2234, 'm_SelectOnLeft')
  request.r(i2235[8], i2235[9], 0, i2234, 'm_SelectOnRight')
  return i2234
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2236 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2237 = data
  i2236.m_NormalColor = new pc.Color(i2237[0], i2237[1], i2237[2], i2237[3])
  i2236.m_HighlightedColor = new pc.Color(i2237[4], i2237[5], i2237[6], i2237[7])
  i2236.m_PressedColor = new pc.Color(i2237[8], i2237[9], i2237[10], i2237[11])
  i2236.m_SelectedColor = new pc.Color(i2237[12], i2237[13], i2237[14], i2237[15])
  i2236.m_DisabledColor = new pc.Color(i2237[16], i2237[17], i2237[18], i2237[19])
  i2236.m_ColorMultiplier = i2237[20]
  i2236.m_FadeDuration = i2237[21]
  return i2236
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2238 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2239 = data
  request.r(i2239[0], i2239[1], 0, i2238, 'm_HighlightedSprite')
  request.r(i2239[2], i2239[3], 0, i2238, 'm_PressedSprite')
  request.r(i2239[4], i2239[5], 0, i2238, 'm_SelectedSprite')
  request.r(i2239[6], i2239[7], 0, i2238, 'm_DisabledSprite')
  return i2238
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2240 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2241 = data
  i2240.m_NormalTrigger = i2241[0]
  i2240.m_HighlightedTrigger = i2241[1]
  i2240.m_PressedTrigger = i2241[2]
  i2240.m_SelectedTrigger = i2241[3]
  i2240.m_DisabledTrigger = i2241[4]
  return i2240
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2242 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2243 = data
  i2242.m_ShowMaskGraphic = !!i2243[0]
  return i2242
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i2244 = root || request.c( 'DriveGameController' )
  var i2245 = data
  request.r(i2245[0], i2245[1], 0, i2244, 'LevelRoot')
  request.r(i2245[2], i2245[3], 0, i2244, 'DragLayer')
  var i2247 = i2245[4]
  var i2246 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i2247.length; i += 1) {
    i2246.add(request.d('DriveStep', i2247[i + 0]));
  }
  i2244.Steps = i2246
  i2244.ReturnTime = i2245[5]
  i2244.BaseSkin = i2245[6]
  i2244.StrictOrder = !!i2245[7]
  request.r(i2245[8], i2245[9], 0, i2244, 'CurrentStepText')
  request.r(i2245[10], i2245[11], 0, i2244, 'MaxStepText')
  request.r(i2245[12], i2245[13], 0, i2244, 'Slider')
  i2244.FillSliderByProgress = !!i2245[14]
  request.r(i2245[15], i2245[16], 0, i2244, 'WinFrame')
  request.r(i2245[17], i2245[18], 0, i2244, 'FailFrame')
  i2244.WinDelay = i2245[19]
  i2244.FailDelay = i2245[20]
  request.r(i2245[21], i2245[22], 0, i2244, 'HintButton')
  request.r(i2245[23], i2245[24], 0, i2244, 'HintCountText')
  i2244.HintCount = i2245[25]
  request.r(i2245[26], i2245[27], 0, i2244, 'Hand')
  i2244.TutorialStepIndex = i2245[28]
  request.r(i2245[29], i2245[30], 0, i2244, 'DefaultPickupSfx')
  i2244.ComicBlockTime = i2245[31]
  i2244.ComicChatDelays = i2245[32]
  i2244.ComicBgFade = i2245[33]
  i2244.ComicChatPop = i2245[34]
  i2244.ComicEndDelay = i2245[35]
  i2244.WinNoComicTime = i2245[36]
  return i2244
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i2250 = root || request.c( 'DriveStep' )
  var i2251 = data
  i2250.Name = i2251[0]
  i2250.IsTap = !!i2251[1]
  request.r(i2251[2], i2251[3], 0, i2250, 'Drag')
  request.r(i2251[4], i2251[5], 0, i2250, 'Target')
  i2250.LockTime = i2251[6]
  var i2253 = i2251[7]
  var i2252 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2253.length; i += 2) {
  request.r(i2253[i + 0], i2253[i + 1], 1, i2252, '')
  }
  i2250.ShowWhileDragging = i2252
  var i2255 = i2251[8]
  var i2254 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2255.length; i += 2) {
  request.r(i2255[i + 0], i2255[i + 1], 1, i2254, '')
  }
  i2250.HideWhileDragging = i2254
  var i2257 = i2251[9]
  var i2256 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i2257.length; i += 1) {
    i2256.add(request.d('DriveToggle', i2257[i + 0]));
  }
  i2250.Toggles = i2256
  var i2259 = i2251[10]
  var i2258 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i2259.length; i += 1) {
    i2258.add(request.d('DriveAnim', i2259[i + 0]));
  }
  i2250.Anims = i2258
  var i2261 = i2251[11]
  var i2260 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.add(request.d('DriveSkinPart', i2261[i + 0]));
  }
  i2250.SkinParts = i2260
  var i2263 = i2251[12]
  var i2262 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.add(request.d('DriveFade', i2263[i + 0]));
  }
  i2250.Fades = i2262
  var i2265 = i2251[13]
  var i2264 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i2265.length; i += 1) {
    i2264.add(request.d('DriveMove', i2265[i + 0]));
  }
  i2250.Moves = i2264
  var i2267 = i2251[14]
  var i2266 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.add(request.d('DriveSfx', i2267[i + 0]));
  }
  i2250.Sfx = i2266
  return i2250
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i2272 = root || request.c( 'DriveToggle' )
  var i2273 = data
  request.r(i2273[0], i2273[1], 0, i2272, 'Target')
  i2272.On = !!i2273[2]
  i2272.Delay = i2273[3]
  return i2272
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i2276 = root || request.c( 'DriveAnim' )
  var i2277 = data
  request.r(i2277[0], i2277[1], 0, i2276, 'Skeleton')
  i2276.Delay = i2277[2]
  i2276.Anim = i2277[3]
  i2276.Time = i2277[4]
  i2276.Then = i2277[5]
  i2276.ThenTime = i2277[6]
  i2276.Next = i2277[7]
  return i2276
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i2280 = root || request.c( 'DriveSkinPart' )
  var i2281 = data
  request.r(i2281[0], i2281[1], 0, i2280, 'Skeleton')
  i2280.Part = i2281[2]
  i2280.Wear = !!i2281[3]
  i2280.Delay = i2281[4]
  return i2280
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i2284 = root || request.c( 'DriveFade' )
  var i2285 = data
  request.r(i2285[0], i2285[1], 0, i2284, 'Target')
  i2284.Delay = i2285[2]
  i2284.Duration = i2285[3]
  return i2284
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i2288 = root || request.c( 'DriveMove' )
  var i2289 = data
  request.r(i2289[0], i2289[1], 0, i2288, 'Target')
  i2288.Delay = i2289[2]
  i2288.To = new pc.Vec2( i2289[3], i2289[4] )
  i2288.Duration = i2289[5]
  i2288.Ease = i2289[6]
  return i2288
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i2292 = root || request.c( 'DriveSfx' )
  var i2293 = data
  request.r(i2293[0], i2293[1], 0, i2292, 'Clip')
  i2292.Delay = i2293[2]
  return i2292
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i2294 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i2295 = data
  i2294.m_Padding = new pc.Vec4( i2295[0], i2295[1], i2295[2], i2295[3] )
  i2294.m_Softness = new pc.Vec2( i2295[4], i2295[5] )
  return i2294
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i2296 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i2297 = data
  request.r(i2297[0], i2297[1], 0, i2296, 'skeletonDataAsset')
  request.r(i2297[2], i2297[3], 0, i2296, 'additiveMaterial')
  request.r(i2297[4], i2297[5], 0, i2296, 'multiplyMaterial')
  request.r(i2297[6], i2297[7], 0, i2296, 'screenMaterial')
  i2296.forceAdditiveMaterial = !!i2297[8]
  i2296.initialSkinName = i2297[9]
  i2296.initialFlipX = !!i2297[10]
  i2296.initialFlipY = !!i2297[11]
  i2296.startingAnimation = i2297[12]
  i2296.startingLoop = !!i2297[13]
  i2296.timeScale = i2297[14]
  i2296.freeze = !!i2297[15]
  i2296.layoutScaleMode = i2297[16]
  i2296.updateWhenInvisible = i2297[17]
  i2296.allowMultipleCanvasRenderers = !!i2297[18]
  var i2299 = i2297[19]
  var i2298 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i2299.length; i += 2) {
  request.r(i2299[i + 0], i2299[i + 1], 1, i2298, '')
  }
  i2296.canvasRenderers = i2298
  i2296.enableSeparatorSlots = !!i2297[20]
  i2296.updateSeparatorPartLocation = !!i2297[21]
  i2296.updateSeparatorPartScale = !!i2297[22]
  i2296.disableMeshAssignmentOnOverride = !!i2297[23]
  i2296.m_SkeletonColor = new pc.Color(i2297[24], i2297[25], i2297[26], i2297[27])
  i2296.referenceSize = new pc.Vec2( i2297[28], i2297[29] )
  i2296.pivotOffset = new pc.Vec2( i2297[30], i2297[31] )
  i2296.referenceScale = i2297[32]
  i2296.layoutScale = i2297[33]
  i2296.rectTransformSize = new pc.Vec2( i2297[34], i2297[35] )
  i2296.editReferenceRect = !!i2297[36]
  var i2301 = i2297[37]
  var i2300 = []
  for(var i = 0; i < i2301.length; i += 1) {
    i2300.push( i2301[i + 0] );
  }
  i2296.separatorSlotNames = i2300
  var i2303 = i2297[38]
  var i2302 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2303.length; i += 2) {
  request.r(i2303[i + 0], i2303[i + 1], 1, i2302, '')
  }
  i2296.separatorParts = i2302
  i2296.physicsPositionInheritanceFactor = new pc.Vec2( i2297[39], i2297[40] )
  i2296.physicsRotationInheritanceFactor = i2297[41]
  request.r(i2297[42], i2297[43], 0, i2296, 'physicsMovementRelativeTo')
  i2296.meshGenerator = request.d('Spine.Unity.MeshGenerator', i2297[44], i2296.meshGenerator)
  i2296.updateTiming = i2297[45]
  i2296.unscaledTime = !!i2297[46]
  request.r(i2297[47], i2297[48], 0, i2296, 'm_Material')
  i2296.m_Maskable = !!i2297[49]
  i2296.m_Color = new pc.Color(i2297[50], i2297[51], i2297[52], i2297[53])
  i2296.m_RaycastTarget = !!i2297[54]
  i2296.m_RaycastPadding = new pc.Vec4( i2297[55], i2297[56], i2297[57], i2297[58] )
  return i2296
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i2310 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i2311 = data
  i2310.settings = request.d('Spine.Unity.MeshGenerator+Settings', i2311[0], i2310.settings)
  return i2310
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i2312 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i2313 = data
  i2312.useClipping = !!i2313[0]
  i2312.zSpacing = i2313[1]
  i2312.tintBlack = !!i2313[2]
  i2312.canvasGroupCompatible = !!i2313[3]
  i2312.pmaVertexColors = !!i2313[4]
  i2312.addNormals = !!i2313[5]
  i2312.calculateTangents = !!i2313[6]
  i2312.immutableTriangles = !!i2313[7]
  return i2312
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2314 = root || request.c( 'UnityEngine.UI.Button' )
  var i2315 = data
  i2314.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2315[0], i2314.m_OnClick)
  i2314.m_Navigation = request.d('UnityEngine.UI.Navigation', i2315[1], i2314.m_Navigation)
  i2314.m_Transition = i2315[2]
  i2314.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2315[3], i2314.m_Colors)
  i2314.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2315[4], i2314.m_SpriteState)
  i2314.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2315[5], i2314.m_AnimationTriggers)
  i2314.m_Interactable = !!i2315[6]
  request.r(i2315[7], i2315[8], 0, i2314, 'm_TargetGraphic')
  return i2314
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2316 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2317 = data
  i2316.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2317[0], i2316.m_PersistentCalls)
  return i2316
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i2318 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i2319 = data
  i2318.targetIsSelf = !!i2319[0]
  request.r(i2319[1], i2319[2], 0, i2318, 'targetGO')
  i2318.tweenTargetIsTargetGO = !!i2319[3]
  i2318.delay = i2319[4]
  i2318.duration = i2319[5]
  i2318.easeType = i2319[6]
  i2318.easeCurve = new pc.AnimationCurve( { keys_flow: i2319[7] } )
  i2318.loopType = i2319[8]
  i2318.loops = i2319[9]
  i2318.id = i2319[10]
  i2318.isRelative = !!i2319[11]
  i2318.isFrom = !!i2319[12]
  i2318.isIndependentUpdate = !!i2319[13]
  i2318.autoKill = !!i2319[14]
  i2318.autoGenerate = !!i2319[15]
  i2318.isActive = !!i2319[16]
  i2318.isValid = !!i2319[17]
  request.r(i2319[18], i2319[19], 0, i2318, 'target')
  i2318.animationType = i2319[20]
  i2318.targetType = i2319[21]
  i2318.forcedTargetType = i2319[22]
  i2318.autoPlay = !!i2319[23]
  i2318.useTargetAsV3 = !!i2319[24]
  i2318.endValueFloat = i2319[25]
  i2318.endValueV3 = new pc.Vec3( i2319[26], i2319[27], i2319[28] )
  i2318.endValueV2 = new pc.Vec2( i2319[29], i2319[30] )
  i2318.endValueColor = new pc.Color(i2319[31], i2319[32], i2319[33], i2319[34])
  i2318.endValueString = i2319[35]
  i2318.endValueRect = UnityEngine.Rect.MinMaxRect(i2319[36], i2319[37], i2319[38], i2319[39])
  request.r(i2319[40], i2319[41], 0, i2318, 'endValueTransform')
  i2318.optionalBool0 = !!i2319[42]
  i2318.optionalBool1 = !!i2319[43]
  i2318.optionalFloat0 = i2319[44]
  i2318.optionalInt0 = i2319[45]
  i2318.optionalRotationMode = i2319[46]
  i2318.optionalScrambleMode = i2319[47]
  i2318.optionalShakeRandomnessMode = i2319[48]
  i2318.optionalString = i2319[49]
  i2318.updateType = i2319[50]
  i2318.isSpeedBased = !!i2319[51]
  i2318.hasOnStart = !!i2319[52]
  i2318.hasOnPlay = !!i2319[53]
  i2318.hasOnUpdate = !!i2319[54]
  i2318.hasOnStepComplete = !!i2319[55]
  i2318.hasOnComplete = !!i2319[56]
  i2318.hasOnTweenCreated = !!i2319[57]
  i2318.hasOnRewind = !!i2319[58]
  i2318.onStart = request.d('UnityEngine.Events.UnityEvent', i2319[59], i2318.onStart)
  i2318.onPlay = request.d('UnityEngine.Events.UnityEvent', i2319[60], i2318.onPlay)
  i2318.onUpdate = request.d('UnityEngine.Events.UnityEvent', i2319[61], i2318.onUpdate)
  i2318.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i2319[62], i2318.onStepComplete)
  i2318.onComplete = request.d('UnityEngine.Events.UnityEvent', i2319[63], i2318.onComplete)
  i2318.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i2319[64], i2318.onTweenCreated)
  i2318.onRewind = request.d('UnityEngine.Events.UnityEvent', i2319[65], i2318.onRewind)
  return i2318
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i2320 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i2321 = data
  i2320.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2321[0], i2320.m_PersistentCalls)
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2323 = data
  request.r(i2323[0], i2323[1], 0, i2322, 'clip')
  request.r(i2323[2], i2323[3], 0, i2322, 'outputAudioMixerGroup')
  i2322.playOnAwake = !!i2323[4]
  i2322.loop = !!i2323[5]
  i2322.time = i2323[6]
  i2322.volume = i2323[7]
  i2322.pitch = i2323[8]
  i2322.enabled = !!i2323[9]
  return i2322
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2324 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2325 = data
  request.r(i2325[0], i2325[1], 0, i2324, 'm_ObjectArgument')
  i2324.m_ObjectArgumentAssemblyTypeName = i2325[2]
  i2324.m_IntArgument = i2325[3]
  i2324.m_FloatArgument = i2325[4]
  i2324.m_StringArgument = i2325[5]
  i2324.m_BoolArgument = !!i2325[6]
  return i2324
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2326 = root || request.c( 'LayoutController' )
  var i2327 = data
  request.r(i2327[0], i2327[1], 0, i2326, 'CTA')
  i2326.hide = !!i2327[2]
  return i2326
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2328 = root || request.c( 'AudioController' )
  var i2329 = data
  request.r(i2329[0], i2329[1], 0, i2328, 'BGM')
  request.r(i2329[2], i2329[3], 0, i2328, 'musicSource')
  request.r(i2329[4], i2329[5], 0, i2328, 'SFXPool')
  return i2328
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2330 = root || request.c( 'LunaController' )
  var i2331 = data
  i2330.TimePlay = i2331[0]
  i2330.CountPlay = i2331[1]
  i2330.BGColor = new pc.Color(i2331[2], i2331[3], i2331[4], i2331[5])
  i2330.GameBGColor = new pc.Color(i2331[6], i2331[7], i2331[8], i2331[9])
  i2330.LevelTextColor = new pc.Color(i2331[10], i2331[11], i2331[12], i2331[13])
  i2330.TitleTextColor = new pc.Color(i2331[14], i2331[15], i2331[16], i2331[17])
  i2330.SubBGColor = new pc.Color(i2331[18], i2331[19], i2331[20], i2331[21])
  request.r(i2331[22], i2331[23], 0, i2330, 'time')
  request.r(i2331[24], i2331[25], 0, i2330, 'BGImage')
  request.r(i2331[26], i2331[27], 0, i2330, 'GameBGImage')
  request.r(i2331[28], i2331[29], 0, i2330, 'levelText')
  request.r(i2331[30], i2331[31], 0, i2330, 'titleText')
  request.r(i2331[32], i2331[33], 0, i2330, 'subBG')
  request.r(i2331[34], i2331[35], 0, i2330, 'endCard')
  var i2333 = i2331[36]
  var i2332 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2333.length; i += 2) {
  request.r(i2333[i + 0], i2333[i + 1], 1, i2332, '')
  }
  i2330.CTA = i2332
  i2330.count = i2331[37]
  return i2330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2336 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2337 = data
  i2336.ambientIntensity = i2337[0]
  i2336.reflectionIntensity = i2337[1]
  i2336.ambientMode = i2337[2]
  i2336.ambientLight = new pc.Color(i2337[3], i2337[4], i2337[5], i2337[6])
  i2336.ambientSkyColor = new pc.Color(i2337[7], i2337[8], i2337[9], i2337[10])
  i2336.ambientGroundColor = new pc.Color(i2337[11], i2337[12], i2337[13], i2337[14])
  i2336.ambientEquatorColor = new pc.Color(i2337[15], i2337[16], i2337[17], i2337[18])
  i2336.fogColor = new pc.Color(i2337[19], i2337[20], i2337[21], i2337[22])
  i2336.fogEndDistance = i2337[23]
  i2336.fogStartDistance = i2337[24]
  i2336.fogDensity = i2337[25]
  i2336.fog = !!i2337[26]
  request.r(i2337[27], i2337[28], 0, i2336, 'skybox')
  i2336.fogMode = i2337[29]
  var i2339 = i2337[30]
  var i2338 = []
  for(var i = 0; i < i2339.length; i += 1) {
    i2338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2339[i + 0]) );
  }
  i2336.lightmaps = i2338
  i2336.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2337[31], i2336.lightProbes)
  i2336.lightmapsMode = i2337[32]
  i2336.mixedBakeMode = i2337[33]
  i2336.environmentLightingMode = i2337[34]
  i2336.ambientProbe = new pc.SphericalHarmonicsL2(i2337[35])
  request.r(i2337[36], i2337[37], 0, i2336, 'customReflection')
  request.r(i2337[38], i2337[39], 0, i2336, 'defaultReflection')
  i2336.defaultReflectionMode = i2337[40]
  i2336.defaultReflectionResolution = i2337[41]
  i2336.sunLightObjectId = i2337[42]
  i2336.pixelLightCount = i2337[43]
  i2336.defaultReflectionHDR = !!i2337[44]
  i2336.hasLightDataAsset = !!i2337[45]
  i2336.hasManualGenerate = !!i2337[46]
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2343 = data
  request.r(i2343[0], i2343[1], 0, i2342, 'lightmapColor')
  request.r(i2343[2], i2343[3], 0, i2342, 'lightmapDirection')
  request.r(i2343[4], i2343[5], 0, i2342, 'shadowMask')
  return i2342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2344 = root || new UnityEngine.LightProbes()
  var i2345 = data
  return i2344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2353 = data
  var i2355 = i2353[0]
  var i2354 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2355.length; i += 1) {
    i2354.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2355[i + 0]));
  }
  i2352.ShaderCompilationErrors = i2354
  i2352.name = i2353[1]
  i2352.guid = i2353[2]
  var i2357 = i2353[3]
  var i2356 = []
  for(var i = 0; i < i2357.length; i += 1) {
    i2356.push( i2357[i + 0] );
  }
  i2352.shaderDefinedKeywords = i2356
  var i2359 = i2353[4]
  var i2358 = []
  for(var i = 0; i < i2359.length; i += 1) {
    i2358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2359[i + 0]) );
  }
  i2352.passes = i2358
  var i2361 = i2353[5]
  var i2360 = []
  for(var i = 0; i < i2361.length; i += 1) {
    i2360.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2361[i + 0]) );
  }
  i2352.usePasses = i2360
  var i2363 = i2353[6]
  var i2362 = []
  for(var i = 0; i < i2363.length; i += 1) {
    i2362.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2363[i + 0]) );
  }
  i2352.defaultParameterValues = i2362
  request.r(i2353[7], i2353[8], 0, i2352, 'unityFallbackShader')
  i2352.readDepth = !!i2353[9]
  i2352.hasDepthOnlyPass = !!i2353[10]
  i2352.isCreatedByShaderGraph = !!i2353[11]
  i2352.disableBatching = !!i2353[12]
  i2352.compiled = !!i2353[13]
  return i2352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2367 = data
  i2366.shaderName = i2367[0]
  i2366.errorMessage = i2367[1]
  return i2366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2370 = root || new pc.UnityShaderPass()
  var i2371 = data
  i2370.id = i2371[0]
  i2370.subShaderIndex = i2371[1]
  i2370.name = i2371[2]
  i2370.passType = i2371[3]
  i2370.grabPassTextureName = i2371[4]
  i2370.usePass = !!i2371[5]
  i2370.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[6], i2370.zTest)
  i2370.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[7], i2370.zWrite)
  i2370.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[8], i2370.culling)
  i2370.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2371[9], i2370.blending)
  i2370.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2371[10], i2370.alphaBlending)
  i2370.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[11], i2370.colorWriteMask)
  i2370.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[12], i2370.offsetUnits)
  i2370.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[13], i2370.offsetFactor)
  i2370.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[14], i2370.stencilRef)
  i2370.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[15], i2370.stencilReadMask)
  i2370.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2371[16], i2370.stencilWriteMask)
  i2370.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2371[17], i2370.stencilOp)
  i2370.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2371[18], i2370.stencilOpFront)
  i2370.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2371[19], i2370.stencilOpBack)
  var i2373 = i2371[20]
  var i2372 = []
  for(var i = 0; i < i2373.length; i += 1) {
    i2372.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2373[i + 0]) );
  }
  i2370.tags = i2372
  var i2375 = i2371[21]
  var i2374 = []
  for(var i = 0; i < i2375.length; i += 1) {
    i2374.push( i2375[i + 0] );
  }
  i2370.passDefinedKeywords = i2374
  var i2377 = i2371[22]
  var i2376 = []
  for(var i = 0; i < i2377.length; i += 1) {
    i2376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2377[i + 0]) );
  }
  i2370.passDefinedKeywordGroups = i2376
  var i2379 = i2371[23]
  var i2378 = []
  for(var i = 0; i < i2379.length; i += 1) {
    i2378.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2379[i + 0]) );
  }
  i2370.variants = i2378
  var i2381 = i2371[24]
  var i2380 = []
  for(var i = 0; i < i2381.length; i += 1) {
    i2380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2381[i + 0]) );
  }
  i2370.excludedVariants = i2380
  i2370.hasDepthReader = !!i2371[25]
  return i2370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2383 = data
  i2382.val = i2383[0]
  i2382.name = i2383[1]
  return i2382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2385 = data
  i2384.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2385[0], i2384.src)
  i2384.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2385[1], i2384.dst)
  i2384.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2385[2], i2384.op)
  return i2384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2387 = data
  i2386.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2387[0], i2386.pass)
  i2386.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2387[1], i2386.fail)
  i2386.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2387[2], i2386.zFail)
  i2386.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2387[3], i2386.comp)
  return i2386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2391 = data
  i2390.name = i2391[0]
  i2390.value = i2391[1]
  return i2390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2395 = data
  var i2397 = i2395[0]
  var i2396 = []
  for(var i = 0; i < i2397.length; i += 1) {
    i2396.push( i2397[i + 0] );
  }
  i2394.keywords = i2396
  i2394.hasDiscard = !!i2395[1]
  return i2394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2401 = data
  i2400.passId = i2401[0]
  i2400.subShaderIndex = i2401[1]
  var i2403 = i2401[2]
  var i2402 = []
  for(var i = 0; i < i2403.length; i += 1) {
    i2402.push( i2403[i + 0] );
  }
  i2400.keywords = i2402
  i2400.vertexProgram = i2401[3]
  i2400.fragmentProgram = i2401[4]
  i2400.exportedForWebGl2 = !!i2401[5]
  i2400.readDepth = !!i2401[6]
  return i2400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2407 = data
  request.r(i2407[0], i2407[1], 0, i2406, 'shader')
  i2406.pass = i2407[2]
  return i2406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2411 = data
  i2410.name = i2411[0]
  i2410.type = i2411[1]
  i2410.value = new pc.Vec4( i2411[2], i2411[3], i2411[4], i2411[5] )
  i2410.textureValue = i2411[6]
  i2410.shaderPropertyFlag = i2411[7]
  return i2410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2413 = data
  i2412.name = i2413[0]
  request.r(i2413[1], i2413[2], 0, i2412, 'texture')
  i2412.aabb = i2413[3]
  i2412.vertices = i2413[4]
  i2412.triangles = i2413[5]
  i2412.textureRect = UnityEngine.Rect.MinMaxRect(i2413[6], i2413[7], i2413[8], i2413[9])
  i2412.packedRect = UnityEngine.Rect.MinMaxRect(i2413[10], i2413[11], i2413[12], i2413[13])
  i2412.border = new pc.Vec4( i2413[14], i2413[15], i2413[16], i2413[17] )
  i2412.transparency = i2413[18]
  i2412.bounds = i2413[19]
  i2412.pixelsPerUnit = i2413[20]
  i2412.textureWidth = i2413[21]
  i2412.textureHeight = i2413[22]
  i2412.nativeSize = new pc.Vec2( i2413[23], i2413[24] )
  i2412.pivot = new pc.Vec2( i2413[25], i2413[26] )
  i2412.textureRectOffset = new pc.Vec2( i2413[27], i2413[28] )
  return i2412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2415 = data
  i2414.name = i2415[0]
  return i2414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2417 = data
  i2416.name = i2417[0]
  i2416.ascent = i2417[1]
  i2416.originalLineHeight = i2417[2]
  i2416.fontSize = i2417[3]
  var i2419 = i2417[4]
  var i2418 = []
  for(var i = 0; i < i2419.length; i += 1) {
    i2418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2419[i + 0]) );
  }
  i2416.characterInfo = i2418
  request.r(i2417[5], i2417[6], 0, i2416, 'texture')
  i2416.originalFontSize = i2417[7]
  return i2416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2423 = data
  i2422.index = i2423[0]
  i2422.advance = i2423[1]
  i2422.bearing = i2423[2]
  i2422.glyphWidth = i2423[3]
  i2422.glyphHeight = i2423[4]
  i2422.minX = i2423[5]
  i2422.maxX = i2423[6]
  i2422.minY = i2423[7]
  i2422.maxY = i2423[8]
  i2422.uvBottomLeftX = i2423[9]
  i2422.uvBottomLeftY = i2423[10]
  i2422.uvBottomRightX = i2423[11]
  i2422.uvBottomRightY = i2423[12]
  i2422.uvTopLeftX = i2423[13]
  i2422.uvTopLeftY = i2423[14]
  i2422.uvTopRightX = i2423[15]
  i2422.uvTopRightY = i2423[16]
  return i2422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2425 = data
  i2424.name = i2425[0]
  i2424.bytes64 = i2425[1]
  i2424.data = i2425[2]
  return i2424
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i2426 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i2427 = data
  var i2429 = i2427[0]
  var i2428 = []
  for(var i = 0; i < i2429.length; i += 2) {
  request.r(i2429[i + 0], i2429[i + 1], 2, i2428, '')
  }
  i2426.atlasAssets = i2428
  i2426.scale = i2427[1]
  request.r(i2427[2], i2427[3], 0, i2426, 'skeletonJSON')
  i2426.isUpgradingBlendModeMaterials = !!i2427[4]
  i2426.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i2427[5], i2426.blendModeMaterials)
  var i2431 = i2427[6]
  var i2430 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i2431.length; i += 2) {
  request.r(i2431[i + 0], i2431[i + 1], 1, i2430, '')
  }
  i2426.skeletonDataModifiers = i2430
  var i2433 = i2427[7]
  var i2432 = []
  for(var i = 0; i < i2433.length; i += 1) {
    i2432.push( i2433[i + 0] );
  }
  i2426.fromAnimation = i2432
  var i2435 = i2427[8]
  var i2434 = []
  for(var i = 0; i < i2435.length; i += 1) {
    i2434.push( i2435[i + 0] );
  }
  i2426.toAnimation = i2434
  i2426.duration = i2427[9]
  i2426.defaultMix = i2427[10]
  request.r(i2427[11], i2427[12], 0, i2426, 'controller')
  return i2426
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i2438 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i2439 = data
  i2438.applyAdditiveMaterial = !!i2439[0]
  var i2441 = i2439[1]
  var i2440 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2441.length; i += 1) {
    i2440.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2441[i + 0]));
  }
  i2438.additiveMaterials = i2440
  var i2443 = i2439[2]
  var i2442 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2443.length; i += 1) {
    i2442.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2443[i + 0]));
  }
  i2438.multiplyMaterials = i2442
  var i2445 = i2439[3]
  var i2444 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2445.length; i += 1) {
    i2444.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2445[i + 0]));
  }
  i2438.screenMaterials = i2444
  i2438.requiresBlendModeMaterials = !!i2439[4]
  return i2438
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i2448 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i2449 = data
  i2448.pageName = i2449[0]
  request.r(i2449[1], i2449[2], 0, i2448, 'material')
  return i2448
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i2452 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i2453 = data
  request.r(i2453[0], i2453[1], 0, i2452, 'atlasFile')
  var i2455 = i2453[2]
  var i2454 = []
  for(var i = 0; i < i2455.length; i += 2) {
  request.r(i2455[i + 0], i2455[i + 1], 2, i2454, '')
  }
  i2452.materials = i2454
  i2452.textureLoadingMode = i2453[3]
  request.r(i2453[4], i2453[5], 0, i2452, 'onDemandTextureLoader')
  return i2452
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2458 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2459 = data
  i2458.useSafeMode = !!i2459[0]
  i2458.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2459[1], i2458.safeModeOptions)
  i2458.timeScale = i2459[2]
  i2458.unscaledTimeScale = i2459[3]
  i2458.useSmoothDeltaTime = !!i2459[4]
  i2458.maxSmoothUnscaledTime = i2459[5]
  i2458.rewindCallbackMode = i2459[6]
  i2458.showUnityEditorReport = !!i2459[7]
  i2458.logBehaviour = i2459[8]
  i2458.drawGizmos = !!i2459[9]
  i2458.defaultRecyclable = !!i2459[10]
  i2458.defaultAutoPlay = i2459[11]
  i2458.defaultUpdateType = i2459[12]
  i2458.defaultTimeScaleIndependent = !!i2459[13]
  i2458.defaultEaseType = i2459[14]
  i2458.defaultEaseOvershootOrAmplitude = i2459[15]
  i2458.defaultEasePeriod = i2459[16]
  i2458.defaultAutoKill = !!i2459[17]
  i2458.defaultLoopType = i2459[18]
  i2458.debugMode = !!i2459[19]
  i2458.debugStoreTargetId = !!i2459[20]
  i2458.showPreviewPanel = !!i2459[21]
  i2458.storeSettingsLocation = i2459[22]
  i2458.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2459[23], i2458.modules)
  i2458.createASMDEF = !!i2459[24]
  i2458.showPlayingTweens = !!i2459[25]
  i2458.showPausedTweens = !!i2459[26]
  return i2458
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2460 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2461 = data
  i2460.logBehaviour = i2461[0]
  i2460.nestedTweenFailureBehaviour = i2461[1]
  return i2460
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2462 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2463 = data
  i2462.showPanel = !!i2463[0]
  i2462.audioEnabled = !!i2463[1]
  i2462.physicsEnabled = !!i2463[2]
  i2462.physics2DEnabled = !!i2463[3]
  i2462.spriteEnabled = !!i2463[4]
  i2462.uiEnabled = !!i2463[5]
  i2462.textMeshProEnabled = !!i2463[6]
  i2462.tk2DEnabled = !!i2463[7]
  i2462.deAudioEnabled = !!i2463[8]
  i2462.deUnityExtendedEnabled = !!i2463[9]
  i2462.epoOutlineEnabled = !!i2463[10]
  return i2462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2465 = data
  var i2467 = i2465[0]
  var i2466 = []
  for(var i = 0; i < i2467.length; i += 1) {
    i2466.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2467[i + 0]) );
  }
  i2464.files = i2466
  i2464.componentToPrefabIds = i2465[1]
  return i2464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2471 = data
  i2470.path = i2471[0]
  request.r(i2471[1], i2471[2], 0, i2470, 'unityObject')
  return i2470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2473 = data
  var i2475 = i2473[0]
  var i2474 = []
  for(var i = 0; i < i2475.length; i += 1) {
    i2474.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2475[i + 0]) );
  }
  i2472.scriptsExecutionOrder = i2474
  var i2477 = i2473[1]
  var i2476 = []
  for(var i = 0; i < i2477.length; i += 1) {
    i2476.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2477[i + 0]) );
  }
  i2472.sortingLayers = i2476
  var i2479 = i2473[2]
  var i2478 = []
  for(var i = 0; i < i2479.length; i += 1) {
    i2478.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2479[i + 0]) );
  }
  i2472.cullingLayers = i2478
  i2472.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2473[3], i2472.timeSettings)
  i2472.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2473[4], i2472.physicsSettings)
  i2472.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2473[5], i2472.physics2DSettings)
  i2472.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2473[6], i2472.qualitySettings)
  i2472.enableRealtimeShadows = !!i2473[7]
  i2472.enableAutoInstancing = !!i2473[8]
  i2472.enableStaticBatching = !!i2473[9]
  i2472.enableDynamicBatching = !!i2473[10]
  i2472.usePreservativeDynamicBatching = !!i2473[11]
  i2472.lightmapEncodingQuality = i2473[12]
  i2472.desiredColorSpace = i2473[13]
  var i2481 = i2473[14]
  var i2480 = []
  for(var i = 0; i < i2481.length; i += 1) {
    i2480.push( i2481[i + 0] );
  }
  i2472.allTags = i2480
  return i2472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2485 = data
  i2484.name = i2485[0]
  i2484.value = i2485[1]
  return i2484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2489 = data
  i2488.id = i2489[0]
  i2488.name = i2489[1]
  i2488.value = i2489[2]
  return i2488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2492 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2493 = data
  i2492.id = i2493[0]
  i2492.name = i2493[1]
  return i2492
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2495 = data
  i2494.fixedDeltaTime = i2495[0]
  i2494.maximumDeltaTime = i2495[1]
  i2494.timeScale = i2495[2]
  i2494.maximumParticleTimestep = i2495[3]
  return i2494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2497 = data
  i2496.gravity = new pc.Vec3( i2497[0], i2497[1], i2497[2] )
  i2496.defaultSolverIterations = i2497[3]
  i2496.bounceThreshold = i2497[4]
  i2496.autoSyncTransforms = !!i2497[5]
  i2496.autoSimulation = !!i2497[6]
  var i2499 = i2497[7]
  var i2498 = []
  for(var i = 0; i < i2499.length; i += 1) {
    i2498.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2499[i + 0]) );
  }
  i2496.collisionMatrix = i2498
  return i2496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2503 = data
  i2502.enabled = !!i2503[0]
  i2502.layerId = i2503[1]
  i2502.otherLayerId = i2503[2]
  return i2502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2504 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2505 = data
  request.r(i2505[0], i2505[1], 0, i2504, 'material')
  i2504.gravity = new pc.Vec2( i2505[2], i2505[3] )
  i2504.positionIterations = i2505[4]
  i2504.velocityIterations = i2505[5]
  i2504.velocityThreshold = i2505[6]
  i2504.maxLinearCorrection = i2505[7]
  i2504.maxAngularCorrection = i2505[8]
  i2504.maxTranslationSpeed = i2505[9]
  i2504.maxRotationSpeed = i2505[10]
  i2504.baumgarteScale = i2505[11]
  i2504.baumgarteTOIScale = i2505[12]
  i2504.timeToSleep = i2505[13]
  i2504.linearSleepTolerance = i2505[14]
  i2504.angularSleepTolerance = i2505[15]
  i2504.defaultContactOffset = i2505[16]
  i2504.autoSimulation = !!i2505[17]
  i2504.queriesHitTriggers = !!i2505[18]
  i2504.queriesStartInColliders = !!i2505[19]
  i2504.callbacksOnDisable = !!i2505[20]
  i2504.reuseCollisionCallbacks = !!i2505[21]
  i2504.autoSyncTransforms = !!i2505[22]
  var i2507 = i2505[23]
  var i2506 = []
  for(var i = 0; i < i2507.length; i += 1) {
    i2506.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2507[i + 0]) );
  }
  i2504.collisionMatrix = i2506
  return i2504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2511 = data
  i2510.enabled = !!i2511[0]
  i2510.layerId = i2511[1]
  i2510.otherLayerId = i2511[2]
  return i2510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2513 = data
  var i2515 = i2513[0]
  var i2514 = []
  for(var i = 0; i < i2515.length; i += 1) {
    i2514.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2515[i + 0]) );
  }
  i2512.qualityLevels = i2514
  var i2517 = i2513[1]
  var i2516 = []
  for(var i = 0; i < i2517.length; i += 1) {
    i2516.push( i2517[i + 0] );
  }
  i2512.names = i2516
  i2512.shadows = i2513[2]
  i2512.anisotropicFiltering = i2513[3]
  i2512.antiAliasing = i2513[4]
  i2512.lodBias = i2513[5]
  i2512.shadowCascades = i2513[6]
  i2512.shadowDistance = i2513[7]
  i2512.shadowmaskMode = i2513[8]
  i2512.shadowProjection = i2513[9]
  i2512.shadowResolution = i2513[10]
  i2512.softParticles = !!i2513[11]
  i2512.softVegetation = !!i2513[12]
  i2512.activeColorSpace = i2513[13]
  i2512.desiredColorSpace = i2513[14]
  i2512.masterTextureLimit = i2513[15]
  i2512.maxQueuedFrames = i2513[16]
  i2512.particleRaycastBudget = i2513[17]
  i2512.pixelLightCount = i2513[18]
  i2512.realtimeReflectionProbes = !!i2513[19]
  i2512.shadowCascade2Split = i2513[20]
  i2512.shadowCascade4Split = new pc.Vec3( i2513[21], i2513[22], i2513[23] )
  i2512.streamingMipmapsActive = !!i2513[24]
  i2512.vSyncCount = i2513[25]
  i2512.asyncUploadBufferSize = i2513[26]
  i2512.asyncUploadTimeSlice = i2513[27]
  i2512.billboardsFaceCameraPosition = !!i2513[28]
  i2512.shadowNearPlaneOffset = i2513[29]
  i2512.streamingMipmapsMemoryBudget = i2513[30]
  i2512.maximumLODLevel = i2513[31]
  i2512.streamingMipmapsAddAllCameras = !!i2513[32]
  i2512.streamingMipmapsMaxLevelReduction = i2513[33]
  i2512.streamingMipmapsRenderersPerFrame = i2513[34]
  i2512.resolutionScalingFixedDPIFactor = i2513[35]
  i2512.streamingMipmapsMaxFileIORequests = i2513[36]
  i2512.currentQualityLevel = i2513[37]
  return i2512
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[21],"74":[75],"76":[7],"77":[11,7],"78":[69],"21":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"24":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","DriveGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","UnityEngine.UI.RectMask2D","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "126.9";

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

Deserializers.buildID = "47bc65e7-2b58-454f-ae7e-274e22c8cce6";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

