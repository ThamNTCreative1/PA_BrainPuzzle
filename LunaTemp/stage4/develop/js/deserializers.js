var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1950 = root || request.c( 'UnityEngine.JointSpring' )
  var i1951 = data
  i1950.spring = i1951[0]
  i1950.damper = i1951[1]
  i1950.targetPosition = i1951[2]
  return i1950
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1952 = root || request.c( 'UnityEngine.JointMotor' )
  var i1953 = data
  i1952.m_TargetVelocity = i1953[0]
  i1952.m_Force = i1953[1]
  i1952.m_FreeSpin = i1953[2]
  return i1952
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1954 = root || request.c( 'UnityEngine.JointLimits' )
  var i1955 = data
  i1954.m_Min = i1955[0]
  i1954.m_Max = i1955[1]
  i1954.m_Bounciness = i1955[2]
  i1954.m_BounceMinVelocity = i1955[3]
  i1954.m_ContactDistance = i1955[4]
  i1954.minBounce = i1955[5]
  i1954.maxBounce = i1955[6]
  return i1954
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1956 = root || request.c( 'UnityEngine.JointDrive' )
  var i1957 = data
  i1956.m_PositionSpring = i1957[0]
  i1956.m_PositionDamper = i1957[1]
  i1956.m_MaximumForce = i1957[2]
  i1956.m_UseAcceleration = i1957[3]
  return i1956
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1958 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1959 = data
  i1958.m_Spring = i1959[0]
  i1958.m_Damper = i1959[1]
  return i1958
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1960 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1961 = data
  i1960.m_Limit = i1961[0]
  i1960.m_Bounciness = i1961[1]
  i1960.m_ContactDistance = i1961[2]
  return i1960
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1962 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1963 = data
  i1962.m_ExtremumSlip = i1963[0]
  i1962.m_ExtremumValue = i1963[1]
  i1962.m_AsymptoteSlip = i1963[2]
  i1962.m_AsymptoteValue = i1963[3]
  i1962.m_Stiffness = i1963[4]
  return i1962
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1964 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1965 = data
  i1964.m_LowerAngle = i1965[0]
  i1964.m_UpperAngle = i1965[1]
  return i1964
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1966 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1967 = data
  i1966.m_MotorSpeed = i1967[0]
  i1966.m_MaximumMotorTorque = i1967[1]
  return i1966
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1968 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1969 = data
  i1968.m_DampingRatio = i1969[0]
  i1968.m_Frequency = i1969[1]
  i1968.m_Angle = i1969[2]
  return i1968
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1970 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1971 = data
  i1970.m_LowerTranslation = i1971[0]
  i1970.m_UpperTranslation = i1971[1]
  return i1970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1973 = data
  i1972.name = i1973[0]
  i1972.width = i1973[1]
  i1972.height = i1973[2]
  i1972.mipmapCount = i1973[3]
  i1972.anisoLevel = i1973[4]
  i1972.filterMode = i1973[5]
  i1972.hdr = !!i1973[6]
  i1972.format = i1973[7]
  i1972.wrapMode = i1973[8]
  i1972.alphaIsTransparency = !!i1973[9]
  i1972.alphaSource = i1973[10]
  i1972.graphicsFormat = i1973[11]
  i1972.sRGBTexture = !!i1973[12]
  i1972.desiredColorSpace = i1973[13]
  i1972.wrapU = i1973[14]
  i1972.wrapV = i1973[15]
  return i1972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1974 = root || new pc.UnityMaterial()
  var i1975 = data
  i1974.name = i1975[0]
  request.r(i1975[1], i1975[2], 0, i1974, 'shader')
  i1974.renderQueue = i1975[3]
  i1974.enableInstancing = !!i1975[4]
  var i1977 = i1975[5]
  var i1976 = []
  for(var i = 0; i < i1977.length; i += 1) {
    i1976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1977[i + 0]) );
  }
  i1974.floatParameters = i1976
  var i1979 = i1975[6]
  var i1978 = []
  for(var i = 0; i < i1979.length; i += 1) {
    i1978.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1979[i + 0]) );
  }
  i1974.colorParameters = i1978
  var i1981 = i1975[7]
  var i1980 = []
  for(var i = 0; i < i1981.length; i += 1) {
    i1980.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1981[i + 0]) );
  }
  i1974.vectorParameters = i1980
  var i1983 = i1975[8]
  var i1982 = []
  for(var i = 0; i < i1983.length; i += 1) {
    i1982.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1983[i + 0]) );
  }
  i1974.textureParameters = i1982
  var i1985 = i1975[9]
  var i1984 = []
  for(var i = 0; i < i1985.length; i += 1) {
    i1984.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1985[i + 0]) );
  }
  i1974.materialFlags = i1984
  return i1974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1989 = data
  i1988.name = i1989[0]
  i1988.value = i1989[1]
  return i1988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1993 = data
  i1992.name = i1993[0]
  i1992.value = new pc.Color(i1993[1], i1993[2], i1993[3], i1993[4])
  return i1992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1997 = data
  i1996.name = i1997[0]
  i1996.value = new pc.Vec4( i1997[1], i1997[2], i1997[3], i1997[4] )
  return i1996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2001 = data
  i2000.name = i2001[0]
  request.r(i2001[1], i2001[2], 0, i2000, 'value')
  return i2000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2005 = data
  i2004.name = i2005[0]
  i2004.enabled = !!i2005[1]
  return i2004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2007 = data
  i2006.name = i2007[0]
  i2006.index = i2007[1]
  i2006.startup = !!i2007[2]
  return i2006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2009 = data
  i2008.aspect = i2009[0]
  i2008.orthographic = !!i2009[1]
  i2008.orthographicSize = i2009[2]
  i2008.backgroundColor = new pc.Color(i2009[3], i2009[4], i2009[5], i2009[6])
  i2008.nearClipPlane = i2009[7]
  i2008.farClipPlane = i2009[8]
  i2008.fieldOfView = i2009[9]
  i2008.depth = i2009[10]
  i2008.clearFlags = i2009[11]
  i2008.cullingMask = i2009[12]
  i2008.rect = i2009[13]
  request.r(i2009[14], i2009[15], 0, i2008, 'targetTexture')
  i2008.usePhysicalProperties = !!i2009[16]
  i2008.focalLength = i2009[17]
  i2008.sensorSize = new pc.Vec2( i2009[18], i2009[19] )
  i2008.lensShift = new pc.Vec2( i2009[20], i2009[21] )
  i2008.gateFit = i2009[22]
  i2008.commandBufferCount = i2009[23]
  i2008.cameraType = i2009[24]
  i2008.enabled = !!i2009[25]
  return i2008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2011 = data
  i2010.name = i2011[0]
  i2010.tagId = i2011[1]
  i2010.enabled = !!i2011[2]
  i2010.isStatic = !!i2011[3]
  i2010.layer = i2011[4]
  return i2010
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2012 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2013 = data
  request.r(i2013[0], i2013[1], 0, i2012, 'm_FirstSelected')
  i2012.m_sendNavigationEvents = !!i2013[2]
  i2012.m_DragThreshold = i2013[3]
  return i2012
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2014 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2015 = data
  i2014.m_HorizontalAxis = i2015[0]
  i2014.m_VerticalAxis = i2015[1]
  i2014.m_SubmitButton = i2015[2]
  i2014.m_CancelButton = i2015[3]
  i2014.m_InputActionsPerSecond = i2015[4]
  i2014.m_RepeatDelay = i2015[5]
  i2014.m_ForceModuleActive = !!i2015[6]
  i2014.m_SendPointerHoverToParent = !!i2015[7]
  return i2014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2017 = data
  i2016.pivot = new pc.Vec2( i2017[0], i2017[1] )
  i2016.anchorMin = new pc.Vec2( i2017[2], i2017[3] )
  i2016.anchorMax = new pc.Vec2( i2017[4], i2017[5] )
  i2016.sizeDelta = new pc.Vec2( i2017[6], i2017[7] )
  i2016.anchoredPosition3D = new pc.Vec3( i2017[8], i2017[9], i2017[10] )
  i2016.rotation = new pc.Quat(i2017[11], i2017[12], i2017[13], i2017[14])
  i2016.scale = new pc.Vec3( i2017[15], i2017[16], i2017[17] )
  return i2016
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2019 = data
  i2018.planeDistance = i2019[0]
  i2018.referencePixelsPerUnit = i2019[1]
  i2018.isFallbackOverlay = !!i2019[2]
  i2018.renderMode = i2019[3]
  i2018.renderOrder = i2019[4]
  i2018.sortingLayerName = i2019[5]
  i2018.sortingOrder = i2019[6]
  i2018.scaleFactor = i2019[7]
  request.r(i2019[8], i2019[9], 0, i2018, 'worldCamera')
  i2018.overrideSorting = !!i2019[10]
  i2018.pixelPerfect = !!i2019[11]
  i2018.targetDisplay = i2019[12]
  i2018.overridePixelPerfect = !!i2019[13]
  i2018.enabled = !!i2019[14]
  return i2018
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2020 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2021 = data
  i2020.m_UiScaleMode = i2021[0]
  i2020.m_ReferencePixelsPerUnit = i2021[1]
  i2020.m_ScaleFactor = i2021[2]
  i2020.m_ReferenceResolution = new pc.Vec2( i2021[3], i2021[4] )
  i2020.m_ScreenMatchMode = i2021[5]
  i2020.m_MatchWidthOrHeight = i2021[6]
  i2020.m_PhysicalUnit = i2021[7]
  i2020.m_FallbackScreenDPI = i2021[8]
  i2020.m_DefaultSpriteDPI = i2021[9]
  i2020.m_DynamicPixelsPerUnit = i2021[10]
  i2020.m_PresetInfoIsWorld = !!i2021[11]
  return i2020
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2022 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2023 = data
  i2022.m_IgnoreReversedGraphics = !!i2023[0]
  i2022.m_BlockingObjects = i2023[1]
  i2022.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2023[2] )
  return i2022
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2025 = data
  i2024.cullTransparentMesh = !!i2025[0]
  return i2024
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2026 = root || request.c( 'UnityEngine.UI.Image' )
  var i2027 = data
  request.r(i2027[0], i2027[1], 0, i2026, 'm_Sprite')
  i2026.m_Type = i2027[2]
  i2026.m_PreserveAspect = !!i2027[3]
  i2026.m_FillCenter = !!i2027[4]
  i2026.m_FillMethod = i2027[5]
  i2026.m_FillAmount = i2027[6]
  i2026.m_FillClockwise = !!i2027[7]
  i2026.m_FillOrigin = i2027[8]
  i2026.m_UseSpriteMesh = !!i2027[9]
  i2026.m_PixelsPerUnitMultiplier = i2027[10]
  request.r(i2027[11], i2027[12], 0, i2026, 'm_Material')
  i2026.m_Maskable = !!i2027[13]
  i2026.m_Color = new pc.Color(i2027[14], i2027[15], i2027[16], i2027[17])
  i2026.m_RaycastTarget = !!i2027[18]
  i2026.m_RaycastPadding = new pc.Vec4( i2027[19], i2027[20], i2027[21], i2027[22] )
  return i2026
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2028 = root || request.c( 'UnityEngine.UI.Text' )
  var i2029 = data
  i2028.m_FontData = request.d('UnityEngine.UI.FontData', i2029[0], i2028.m_FontData)
  i2028.m_Text = i2029[1]
  request.r(i2029[2], i2029[3], 0, i2028, 'm_Material')
  i2028.m_Maskable = !!i2029[4]
  i2028.m_Color = new pc.Color(i2029[5], i2029[6], i2029[7], i2029[8])
  i2028.m_RaycastTarget = !!i2029[9]
  i2028.m_RaycastPadding = new pc.Vec4( i2029[10], i2029[11], i2029[12], i2029[13] )
  return i2028
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2030 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2031 = data
  request.r(i2031[0], i2031[1], 0, i2030, 'm_Font')
  i2030.m_FontSize = i2031[2]
  i2030.m_FontStyle = i2031[3]
  i2030.m_BestFit = !!i2031[4]
  i2030.m_MinSize = i2031[5]
  i2030.m_MaxSize = i2031[6]
  i2030.m_Alignment = i2031[7]
  i2030.m_AlignByGeometry = !!i2031[8]
  i2030.m_RichText = !!i2031[9]
  i2030.m_HorizontalOverflow = i2031[10]
  i2030.m_VerticalOverflow = i2031[11]
  i2030.m_LineSpacing = i2031[12]
  return i2030
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i2032 = root || request.c( 'UnityEngine.UI.Slider' )
  var i2033 = data
  request.r(i2033[0], i2033[1], 0, i2032, 'm_FillRect')
  request.r(i2033[2], i2033[3], 0, i2032, 'm_HandleRect')
  i2032.m_Direction = i2033[4]
  i2032.m_MinValue = i2033[5]
  i2032.m_MaxValue = i2033[6]
  i2032.m_WholeNumbers = !!i2033[7]
  i2032.m_Value = i2033[8]
  i2032.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i2033[9], i2032.m_OnValueChanged)
  i2032.m_Navigation = request.d('UnityEngine.UI.Navigation', i2033[10], i2032.m_Navigation)
  i2032.m_Transition = i2033[11]
  i2032.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2033[12], i2032.m_Colors)
  i2032.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2033[13], i2032.m_SpriteState)
  i2032.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2033[14], i2032.m_AnimationTriggers)
  i2032.m_Interactable = !!i2033[15]
  request.r(i2033[16], i2033[17], 0, i2032, 'm_TargetGraphic')
  return i2032
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i2034 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i2035 = data
  i2034.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2035[0], i2034.m_PersistentCalls)
  return i2034
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2036 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2037 = data
  var i2039 = i2037[0]
  var i2038 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2039.length; i += 1) {
    i2038.add(request.d('UnityEngine.Events.PersistentCall', i2039[i + 0]));
  }
  i2036.m_Calls = i2038
  return i2036
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2042 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2043 = data
  request.r(i2043[0], i2043[1], 0, i2042, 'm_Target')
  i2042.m_TargetAssemblyTypeName = i2043[2]
  i2042.m_MethodName = i2043[3]
  i2042.m_Mode = i2043[4]
  i2042.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2043[5], i2042.m_Arguments)
  i2042.m_CallState = i2043[6]
  return i2042
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2044 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2045 = data
  i2044.m_Mode = i2045[0]
  i2044.m_WrapAround = !!i2045[1]
  request.r(i2045[2], i2045[3], 0, i2044, 'm_SelectOnUp')
  request.r(i2045[4], i2045[5], 0, i2044, 'm_SelectOnDown')
  request.r(i2045[6], i2045[7], 0, i2044, 'm_SelectOnLeft')
  request.r(i2045[8], i2045[9], 0, i2044, 'm_SelectOnRight')
  return i2044
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2046 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2047 = data
  i2046.m_NormalColor = new pc.Color(i2047[0], i2047[1], i2047[2], i2047[3])
  i2046.m_HighlightedColor = new pc.Color(i2047[4], i2047[5], i2047[6], i2047[7])
  i2046.m_PressedColor = new pc.Color(i2047[8], i2047[9], i2047[10], i2047[11])
  i2046.m_SelectedColor = new pc.Color(i2047[12], i2047[13], i2047[14], i2047[15])
  i2046.m_DisabledColor = new pc.Color(i2047[16], i2047[17], i2047[18], i2047[19])
  i2046.m_ColorMultiplier = i2047[20]
  i2046.m_FadeDuration = i2047[21]
  return i2046
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2048 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2049 = data
  request.r(i2049[0], i2049[1], 0, i2048, 'm_HighlightedSprite')
  request.r(i2049[2], i2049[3], 0, i2048, 'm_PressedSprite')
  request.r(i2049[4], i2049[5], 0, i2048, 'm_SelectedSprite')
  request.r(i2049[6], i2049[7], 0, i2048, 'm_DisabledSprite')
  return i2048
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2050 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2051 = data
  i2050.m_NormalTrigger = i2051[0]
  i2050.m_HighlightedTrigger = i2051[1]
  i2050.m_PressedTrigger = i2051[2]
  i2050.m_SelectedTrigger = i2051[3]
  i2050.m_DisabledTrigger = i2051[4]
  return i2050
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2052 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2053 = data
  i2052.m_ShowMaskGraphic = !!i2053[0]
  return i2052
}

Deserializers["StallGameController"] = function (request, data, root) {
  var i2054 = root || request.c( 'StallGameController' )
  var i2055 = data
  i2054.StepsBeforeLeave = i2055[0]
  i2054.LeaveDelay = i2055[1]
  request.r(i2055[2], i2055[3], 0, i2054, 'PakornPivot')
  request.r(i2055[4], i2055[5], 0, i2054, 'Pakorn')
  i2054.LeaveTo = new pc.Vec2( i2055[6], i2055[7] )
  i2054.LeaveTime = i2055[8]
  request.r(i2055[9], i2055[10], 0, i2054, 'Window')
  i2054.PeekDelay = i2055[11]
  i2054.PeekTime = i2055[12]
  request.r(i2055[13], i2055[14], 0, i2054, 'Workwear')
  request.r(i2055[15], i2055[16], 0, i2054, 'LevelRoot')
  request.r(i2055[17], i2055[18], 0, i2054, 'DragLayer')
  var i2057 = i2055[19]
  var i2056 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i2057.length; i += 1) {
    i2056.add(request.d('DriveStep', i2057[i + 0]));
  }
  i2054.Steps = i2056
  i2054.ReturnTime = i2055[20]
  i2054.BaseSkin = i2055[21]
  i2054.StrictOrder = !!i2055[22]
  var i2059 = i2055[23]
  var i2058 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i2059.length; i += 2) {
  request.r(i2059[i + 0], i2059[i + 1], 1, i2058, '')
  }
  i2054.DragPool = i2058
  request.r(i2055[24], i2055[25], 0, i2054, 'CurrentStepText')
  request.r(i2055[26], i2055[27], 0, i2054, 'MaxStepText')
  request.r(i2055[28], i2055[29], 0, i2054, 'Slider')
  i2054.FillSliderByProgress = !!i2055[30]
  request.r(i2055[31], i2055[32], 0, i2054, 'WinFrame')
  request.r(i2055[33], i2055[34], 0, i2054, 'FailFrame')
  i2054.WinDelay = i2055[35]
  i2054.FailDelay = i2055[36]
  request.r(i2055[37], i2055[38], 0, i2054, 'HintButton')
  request.r(i2055[39], i2055[40], 0, i2054, 'HintCountText')
  i2054.HintCount = i2055[41]
  request.r(i2055[42], i2055[43], 0, i2054, 'Hand')
  i2054.TutorialStepIndex = i2055[44]
  i2054.DragCountTime = i2055[45]
  i2054.IdleHintDelay = i2055[46]
  request.r(i2055[47], i2055[48], 0, i2054, 'DefaultPickupSfx')
  i2054.ComicBlockTime = i2055[49]
  i2054.ComicChatDelays = i2055[50]
  i2054.ComicBgFade = i2055[51]
  i2054.ComicChatPop = i2055[52]
  i2054.ComicEndDelay = i2055[53]
  i2054.WinNoComicTime = i2055[54]
  return i2054
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i2062 = root || request.c( 'DriveStep' )
  var i2063 = data
  i2062.Name = i2063[0]
  i2062.IsTap = !!i2063[1]
  request.r(i2063[2], i2063[3], 0, i2062, 'Drag')
  request.r(i2063[4], i2063[5], 0, i2062, 'Target')
  i2062.LockTime = i2063[6]
  var i2065 = i2063[7]
  var i2064 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2065.length; i += 2) {
  request.r(i2065[i + 0], i2065[i + 1], 1, i2064, '')
  }
  i2062.ShowWhileDragging = i2064
  var i2067 = i2063[8]
  var i2066 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2067.length; i += 2) {
  request.r(i2067[i + 0], i2067[i + 1], 1, i2066, '')
  }
  i2062.HideWhileDragging = i2066
  request.r(i2063[9], i2063[10], 0, i2062, 'PickupSkeleton')
  i2062.PickupAnim = i2063[11]
  i2062.RestoreAnim = i2063[12]
  i2062.PickupSkin = i2063[13]
  i2062.RestoreSkin = i2063[14]
  var i2069 = i2063[15]
  var i2068 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i2069.length; i += 1) {
    i2068.add(request.d('DriveToggle', i2069[i + 0]));
  }
  i2062.Toggles = i2068
  var i2071 = i2063[16]
  var i2070 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i2071.length; i += 1) {
    i2070.add(request.d('DriveAnim', i2071[i + 0]));
  }
  i2062.Anims = i2070
  var i2073 = i2063[17]
  var i2072 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i2073.length; i += 1) {
    i2072.add(request.d('DriveSkinPart', i2073[i + 0]));
  }
  i2062.SkinParts = i2072
  var i2075 = i2063[18]
  var i2074 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i2075.length; i += 1) {
    i2074.add(request.d('DriveFade', i2075[i + 0]));
  }
  i2062.Fades = i2074
  var i2077 = i2063[19]
  var i2076 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i2077.length; i += 1) {
    i2076.add(request.d('DriveMove', i2077[i + 0]));
  }
  i2062.Moves = i2076
  var i2079 = i2063[20]
  var i2078 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i2079.length; i += 1) {
    i2078.add(request.d('DriveScale', i2079[i + 0]));
  }
  i2062.Scales = i2078
  var i2081 = i2063[21]
  var i2080 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i2081.length; i += 1) {
    i2080.add(request.d('DriveSfx', i2081[i + 0]));
  }
  i2062.Sfx = i2080
  return i2062
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i2086 = root || request.c( 'DriveToggle' )
  var i2087 = data
  request.r(i2087[0], i2087[1], 0, i2086, 'Target')
  i2086.On = !!i2087[2]
  i2086.Delay = i2087[3]
  return i2086
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i2090 = root || request.c( 'DriveAnim' )
  var i2091 = data
  request.r(i2091[0], i2091[1], 0, i2090, 'Skeleton')
  i2090.Delay = i2091[2]
  i2090.Anim = i2091[3]
  i2090.Time = i2091[4]
  i2090.Then = i2091[5]
  i2090.ThenTime = i2091[6]
  i2090.Next = i2091[7]
  i2090.Once = !!i2091[8]
  return i2090
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i2094 = root || request.c( 'DriveSkinPart' )
  var i2095 = data
  request.r(i2095[0], i2095[1], 0, i2094, 'Skeleton')
  i2094.Part = i2095[2]
  i2094.Wear = !!i2095[3]
  i2094.Delay = i2095[4]
  return i2094
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i2098 = root || request.c( 'DriveFade' )
  var i2099 = data
  request.r(i2099[0], i2099[1], 0, i2098, 'Target')
  i2098.Delay = i2099[2]
  i2098.Duration = i2099[3]
  i2098.To = i2099[4]
  return i2098
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i2102 = root || request.c( 'DriveMove' )
  var i2103 = data
  request.r(i2103[0], i2103[1], 0, i2102, 'Target')
  i2102.Delay = i2103[2]
  i2102.To = new pc.Vec2( i2103[3], i2103[4] )
  i2102.Duration = i2103[5]
  i2102.Ease = i2103[6]
  return i2102
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i2106 = root || request.c( 'DriveScale' )
  var i2107 = data
  request.r(i2107[0], i2107[1], 0, i2106, 'Target')
  i2106.Delay = i2107[2]
  i2106.To = new pc.Vec3( i2107[3], i2107[4], i2107[5] )
  i2106.Duration = i2107[6]
  i2106.Ease = i2107[7]
  return i2106
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i2110 = root || request.c( 'DriveSfx' )
  var i2111 = data
  request.r(i2111[0], i2111[1], 0, i2110, 'Clip')
  i2110.Delay = i2111[2]
  return i2110
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i2114 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i2115 = data
  request.r(i2115[0], i2115[1], 0, i2114, 'skeletonDataAsset')
  request.r(i2115[2], i2115[3], 0, i2114, 'additiveMaterial')
  request.r(i2115[4], i2115[5], 0, i2114, 'multiplyMaterial')
  request.r(i2115[6], i2115[7], 0, i2114, 'screenMaterial')
  i2114.forceAdditiveMaterial = !!i2115[8]
  i2114.initialSkinName = i2115[9]
  i2114.initialFlipX = !!i2115[10]
  i2114.initialFlipY = !!i2115[11]
  i2114.startingAnimation = i2115[12]
  i2114.startingLoop = !!i2115[13]
  i2114.timeScale = i2115[14]
  i2114.freeze = !!i2115[15]
  i2114.layoutScaleMode = i2115[16]
  i2114.updateWhenInvisible = i2115[17]
  i2114.allowMultipleCanvasRenderers = !!i2115[18]
  var i2117 = i2115[19]
  var i2116 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i2117.length; i += 2) {
  request.r(i2117[i + 0], i2117[i + 1], 1, i2116, '')
  }
  i2114.canvasRenderers = i2116
  i2114.enableSeparatorSlots = !!i2115[20]
  i2114.updateSeparatorPartLocation = !!i2115[21]
  i2114.updateSeparatorPartScale = !!i2115[22]
  i2114.disableMeshAssignmentOnOverride = !!i2115[23]
  i2114.m_SkeletonColor = new pc.Color(i2115[24], i2115[25], i2115[26], i2115[27])
  i2114.referenceSize = new pc.Vec2( i2115[28], i2115[29] )
  i2114.pivotOffset = new pc.Vec2( i2115[30], i2115[31] )
  i2114.referenceScale = i2115[32]
  i2114.layoutScale = i2115[33]
  i2114.rectTransformSize = new pc.Vec2( i2115[34], i2115[35] )
  i2114.editReferenceRect = !!i2115[36]
  var i2119 = i2115[37]
  var i2118 = []
  for(var i = 0; i < i2119.length; i += 1) {
    i2118.push( i2119[i + 0] );
  }
  i2114.separatorSlotNames = i2118
  var i2121 = i2115[38]
  var i2120 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2121.length; i += 2) {
  request.r(i2121[i + 0], i2121[i + 1], 1, i2120, '')
  }
  i2114.separatorParts = i2120
  i2114.physicsPositionInheritanceFactor = new pc.Vec2( i2115[39], i2115[40] )
  i2114.physicsRotationInheritanceFactor = i2115[41]
  request.r(i2115[42], i2115[43], 0, i2114, 'physicsMovementRelativeTo')
  i2114.meshGenerator = request.d('Spine.Unity.MeshGenerator', i2115[44], i2114.meshGenerator)
  i2114.updateTiming = i2115[45]
  i2114.unscaledTime = !!i2115[46]
  request.r(i2115[47], i2115[48], 0, i2114, 'm_Material')
  i2114.m_Maskable = !!i2115[49]
  i2114.m_Color = new pc.Color(i2115[50], i2115[51], i2115[52], i2115[53])
  i2114.m_RaycastTarget = !!i2115[54]
  i2114.m_RaycastPadding = new pc.Vec4( i2115[55], i2115[56], i2115[57], i2115[58] )
  return i2114
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i2128 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i2129 = data
  i2128.settings = request.d('Spine.Unity.MeshGenerator+Settings', i2129[0], i2128.settings)
  return i2128
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i2130 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i2131 = data
  i2130.useClipping = !!i2131[0]
  i2130.zSpacing = i2131[1]
  i2130.tintBlack = !!i2131[2]
  i2130.canvasGroupCompatible = !!i2131[3]
  i2130.pmaVertexColors = !!i2131[4]
  i2130.addNormals = !!i2131[5]
  i2130.calculateTangents = !!i2131[6]
  i2130.immutableTriangles = !!i2131[7]
  return i2130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2133 = data
  i2132.m_Alpha = i2133[0]
  i2132.m_Interactable = !!i2133[1]
  i2132.m_BlocksRaycasts = !!i2133[2]
  i2132.m_IgnoreParentGroups = !!i2133[3]
  i2132.enabled = !!i2133[4]
  return i2132
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2134 = root || request.c( 'UnityEngine.UI.Button' )
  var i2135 = data
  i2134.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2135[0], i2134.m_OnClick)
  i2134.m_Navigation = request.d('UnityEngine.UI.Navigation', i2135[1], i2134.m_Navigation)
  i2134.m_Transition = i2135[2]
  i2134.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2135[3], i2134.m_Colors)
  i2134.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2135[4], i2134.m_SpriteState)
  i2134.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2135[5], i2134.m_AnimationTriggers)
  i2134.m_Interactable = !!i2135[6]
  request.r(i2135[7], i2135[8], 0, i2134, 'm_TargetGraphic')
  return i2134
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2136 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2137 = data
  i2136.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2137[0], i2136.m_PersistentCalls)
  return i2136
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i2138 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i2139 = data
  i2138.targetIsSelf = !!i2139[0]
  request.r(i2139[1], i2139[2], 0, i2138, 'targetGO')
  i2138.tweenTargetIsTargetGO = !!i2139[3]
  i2138.delay = i2139[4]
  i2138.duration = i2139[5]
  i2138.easeType = i2139[6]
  i2138.easeCurve = new pc.AnimationCurve( { keys_flow: i2139[7] } )
  i2138.loopType = i2139[8]
  i2138.loops = i2139[9]
  i2138.id = i2139[10]
  i2138.isRelative = !!i2139[11]
  i2138.isFrom = !!i2139[12]
  i2138.isIndependentUpdate = !!i2139[13]
  i2138.autoKill = !!i2139[14]
  i2138.autoGenerate = !!i2139[15]
  i2138.isActive = !!i2139[16]
  i2138.isValid = !!i2139[17]
  request.r(i2139[18], i2139[19], 0, i2138, 'target')
  i2138.animationType = i2139[20]
  i2138.targetType = i2139[21]
  i2138.forcedTargetType = i2139[22]
  i2138.autoPlay = !!i2139[23]
  i2138.useTargetAsV3 = !!i2139[24]
  i2138.endValueFloat = i2139[25]
  i2138.endValueV3 = new pc.Vec3( i2139[26], i2139[27], i2139[28] )
  i2138.endValueV2 = new pc.Vec2( i2139[29], i2139[30] )
  i2138.endValueColor = new pc.Color(i2139[31], i2139[32], i2139[33], i2139[34])
  i2138.endValueString = i2139[35]
  i2138.endValueRect = UnityEngine.Rect.MinMaxRect(i2139[36], i2139[37], i2139[38], i2139[39])
  request.r(i2139[40], i2139[41], 0, i2138, 'endValueTransform')
  i2138.optionalBool0 = !!i2139[42]
  i2138.optionalBool1 = !!i2139[43]
  i2138.optionalFloat0 = i2139[44]
  i2138.optionalInt0 = i2139[45]
  i2138.optionalRotationMode = i2139[46]
  i2138.optionalScrambleMode = i2139[47]
  i2138.optionalShakeRandomnessMode = i2139[48]
  i2138.optionalString = i2139[49]
  i2138.updateType = i2139[50]
  i2138.isSpeedBased = !!i2139[51]
  i2138.hasOnStart = !!i2139[52]
  i2138.hasOnPlay = !!i2139[53]
  i2138.hasOnUpdate = !!i2139[54]
  i2138.hasOnStepComplete = !!i2139[55]
  i2138.hasOnComplete = !!i2139[56]
  i2138.hasOnTweenCreated = !!i2139[57]
  i2138.hasOnRewind = !!i2139[58]
  i2138.onStart = request.d('UnityEngine.Events.UnityEvent', i2139[59], i2138.onStart)
  i2138.onPlay = request.d('UnityEngine.Events.UnityEvent', i2139[60], i2138.onPlay)
  i2138.onUpdate = request.d('UnityEngine.Events.UnityEvent', i2139[61], i2138.onUpdate)
  i2138.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i2139[62], i2138.onStepComplete)
  i2138.onComplete = request.d('UnityEngine.Events.UnityEvent', i2139[63], i2138.onComplete)
  i2138.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i2139[64], i2138.onTweenCreated)
  i2138.onRewind = request.d('UnityEngine.Events.UnityEvent', i2139[65], i2138.onRewind)
  return i2138
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i2140 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i2141 = data
  i2140.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2141[0], i2140.m_PersistentCalls)
  return i2140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2143 = data
  request.r(i2143[0], i2143[1], 0, i2142, 'clip')
  request.r(i2143[2], i2143[3], 0, i2142, 'outputAudioMixerGroup')
  i2142.playOnAwake = !!i2143[4]
  i2142.loop = !!i2143[5]
  i2142.time = i2143[6]
  i2142.volume = i2143[7]
  i2142.pitch = i2143[8]
  i2142.enabled = !!i2143[9]
  return i2142
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2144 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2145 = data
  request.r(i2145[0], i2145[1], 0, i2144, 'm_ObjectArgument')
  i2144.m_ObjectArgumentAssemblyTypeName = i2145[2]
  i2144.m_IntArgument = i2145[3]
  i2144.m_FloatArgument = i2145[4]
  i2144.m_StringArgument = i2145[5]
  i2144.m_BoolArgument = !!i2145[6]
  return i2144
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2146 = root || request.c( 'LayoutController' )
  var i2147 = data
  request.r(i2147[0], i2147[1], 0, i2146, 'CTA')
  i2146.hide = !!i2147[2]
  return i2146
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2148 = root || request.c( 'AudioController' )
  var i2149 = data
  request.r(i2149[0], i2149[1], 0, i2148, 'BGM')
  request.r(i2149[2], i2149[3], 0, i2148, 'musicSource')
  request.r(i2149[4], i2149[5], 0, i2148, 'SFXPool')
  return i2148
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2150 = root || request.c( 'LunaController' )
  var i2151 = data
  i2150.TimePlay = i2151[0]
  i2150.CountPlay = i2151[1]
  i2150.DragCountTime = i2151[2]
  i2150.AppLovin = !!i2151[3]
  i2150.IdleHintDelay = i2151[4]
  i2150.LevelTextValue = i2151[5]
  i2150.TitleTextValue = i2151[6]
  i2150.BGColor = new pc.Color(i2151[7], i2151[8], i2151[9], i2151[10])
  i2150.GameBGColor = new pc.Color(i2151[11], i2151[12], i2151[13], i2151[14])
  i2150.LevelTextColor = new pc.Color(i2151[15], i2151[16], i2151[17], i2151[18])
  i2150.TitleTextColor = new pc.Color(i2151[19], i2151[20], i2151[21], i2151[22])
  i2150.SubBGColor = new pc.Color(i2151[23], i2151[24], i2151[25], i2151[26])
  request.r(i2151[27], i2151[28], 0, i2150, 'time')
  request.r(i2151[29], i2151[30], 0, i2150, 'BGImage')
  request.r(i2151[31], i2151[32], 0, i2150, 'GameBGImage')
  request.r(i2151[33], i2151[34], 0, i2150, 'levelText')
  request.r(i2151[35], i2151[36], 0, i2150, 'titleText')
  request.r(i2151[37], i2151[38], 0, i2150, 'subBG')
  request.r(i2151[39], i2151[40], 0, i2150, 'endCard')
  var i2153 = i2151[41]
  var i2152 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2153.length; i += 2) {
  request.r(i2153[i + 0], i2153[i + 1], 1, i2152, '')
  }
  i2150.CTA = i2152
  i2150.count = i2151[42]
  return i2150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2157 = data
  i2156.ambientIntensity = i2157[0]
  i2156.reflectionIntensity = i2157[1]
  i2156.ambientMode = i2157[2]
  i2156.ambientLight = new pc.Color(i2157[3], i2157[4], i2157[5], i2157[6])
  i2156.ambientSkyColor = new pc.Color(i2157[7], i2157[8], i2157[9], i2157[10])
  i2156.ambientGroundColor = new pc.Color(i2157[11], i2157[12], i2157[13], i2157[14])
  i2156.ambientEquatorColor = new pc.Color(i2157[15], i2157[16], i2157[17], i2157[18])
  i2156.fogColor = new pc.Color(i2157[19], i2157[20], i2157[21], i2157[22])
  i2156.fogEndDistance = i2157[23]
  i2156.fogStartDistance = i2157[24]
  i2156.fogDensity = i2157[25]
  i2156.fog = !!i2157[26]
  request.r(i2157[27], i2157[28], 0, i2156, 'skybox')
  i2156.fogMode = i2157[29]
  var i2159 = i2157[30]
  var i2158 = []
  for(var i = 0; i < i2159.length; i += 1) {
    i2158.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2159[i + 0]) );
  }
  i2156.lightmaps = i2158
  i2156.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2157[31], i2156.lightProbes)
  i2156.lightmapsMode = i2157[32]
  i2156.mixedBakeMode = i2157[33]
  i2156.environmentLightingMode = i2157[34]
  i2156.ambientProbe = new pc.SphericalHarmonicsL2(i2157[35])
  request.r(i2157[36], i2157[37], 0, i2156, 'customReflection')
  request.r(i2157[38], i2157[39], 0, i2156, 'defaultReflection')
  i2156.defaultReflectionMode = i2157[40]
  i2156.defaultReflectionResolution = i2157[41]
  i2156.sunLightObjectId = i2157[42]
  i2156.pixelLightCount = i2157[43]
  i2156.defaultReflectionHDR = !!i2157[44]
  i2156.hasLightDataAsset = !!i2157[45]
  i2156.hasManualGenerate = !!i2157[46]
  return i2156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2163 = data
  request.r(i2163[0], i2163[1], 0, i2162, 'lightmapColor')
  request.r(i2163[2], i2163[3], 0, i2162, 'lightmapDirection')
  request.r(i2163[4], i2163[5], 0, i2162, 'shadowMask')
  return i2162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2164 = root || new UnityEngine.LightProbes()
  var i2165 = data
  return i2164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2173 = data
  var i2175 = i2173[0]
  var i2174 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2175.length; i += 1) {
    i2174.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2175[i + 0]));
  }
  i2172.ShaderCompilationErrors = i2174
  i2172.name = i2173[1]
  i2172.guid = i2173[2]
  var i2177 = i2173[3]
  var i2176 = []
  for(var i = 0; i < i2177.length; i += 1) {
    i2176.push( i2177[i + 0] );
  }
  i2172.shaderDefinedKeywords = i2176
  var i2179 = i2173[4]
  var i2178 = []
  for(var i = 0; i < i2179.length; i += 1) {
    i2178.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2179[i + 0]) );
  }
  i2172.passes = i2178
  var i2181 = i2173[5]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2181[i + 0]) );
  }
  i2172.usePasses = i2180
  var i2183 = i2173[6]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2183[i + 0]) );
  }
  i2172.defaultParameterValues = i2182
  request.r(i2173[7], i2173[8], 0, i2172, 'unityFallbackShader')
  i2172.readDepth = !!i2173[9]
  i2172.hasDepthOnlyPass = !!i2173[10]
  i2172.isCreatedByShaderGraph = !!i2173[11]
  i2172.disableBatching = !!i2173[12]
  i2172.compiled = !!i2173[13]
  return i2172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2187 = data
  i2186.shaderName = i2187[0]
  i2186.errorMessage = i2187[1]
  return i2186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2190 = root || new pc.UnityShaderPass()
  var i2191 = data
  i2190.id = i2191[0]
  i2190.subShaderIndex = i2191[1]
  i2190.name = i2191[2]
  i2190.passType = i2191[3]
  i2190.grabPassTextureName = i2191[4]
  i2190.usePass = !!i2191[5]
  i2190.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[6], i2190.zTest)
  i2190.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[7], i2190.zWrite)
  i2190.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[8], i2190.culling)
  i2190.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2191[9], i2190.blending)
  i2190.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2191[10], i2190.alphaBlending)
  i2190.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[11], i2190.colorWriteMask)
  i2190.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[12], i2190.offsetUnits)
  i2190.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[13], i2190.offsetFactor)
  i2190.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[14], i2190.stencilRef)
  i2190.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[15], i2190.stencilReadMask)
  i2190.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2191[16], i2190.stencilWriteMask)
  i2190.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2191[17], i2190.stencilOp)
  i2190.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2191[18], i2190.stencilOpFront)
  i2190.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2191[19], i2190.stencilOpBack)
  var i2193 = i2191[20]
  var i2192 = []
  for(var i = 0; i < i2193.length; i += 1) {
    i2192.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2193[i + 0]) );
  }
  i2190.tags = i2192
  var i2195 = i2191[21]
  var i2194 = []
  for(var i = 0; i < i2195.length; i += 1) {
    i2194.push( i2195[i + 0] );
  }
  i2190.passDefinedKeywords = i2194
  var i2197 = i2191[22]
  var i2196 = []
  for(var i = 0; i < i2197.length; i += 1) {
    i2196.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2197[i + 0]) );
  }
  i2190.passDefinedKeywordGroups = i2196
  var i2199 = i2191[23]
  var i2198 = []
  for(var i = 0; i < i2199.length; i += 1) {
    i2198.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2199[i + 0]) );
  }
  i2190.variants = i2198
  var i2201 = i2191[24]
  var i2200 = []
  for(var i = 0; i < i2201.length; i += 1) {
    i2200.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2201[i + 0]) );
  }
  i2190.excludedVariants = i2200
  i2190.hasDepthReader = !!i2191[25]
  return i2190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2203 = data
  i2202.val = i2203[0]
  i2202.name = i2203[1]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2205 = data
  i2204.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2205[0], i2204.src)
  i2204.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2205[1], i2204.dst)
  i2204.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2205[2], i2204.op)
  return i2204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2207 = data
  i2206.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2207[0], i2206.pass)
  i2206.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2207[1], i2206.fail)
  i2206.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2207[2], i2206.zFail)
  i2206.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2207[3], i2206.comp)
  return i2206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2211 = data
  i2210.name = i2211[0]
  i2210.value = i2211[1]
  return i2210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2215 = data
  var i2217 = i2215[0]
  var i2216 = []
  for(var i = 0; i < i2217.length; i += 1) {
    i2216.push( i2217[i + 0] );
  }
  i2214.keywords = i2216
  i2214.hasDiscard = !!i2215[1]
  return i2214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2221 = data
  i2220.passId = i2221[0]
  i2220.subShaderIndex = i2221[1]
  var i2223 = i2221[2]
  var i2222 = []
  for(var i = 0; i < i2223.length; i += 1) {
    i2222.push( i2223[i + 0] );
  }
  i2220.keywords = i2222
  i2220.vertexProgram = i2221[3]
  i2220.fragmentProgram = i2221[4]
  i2220.exportedForWebGl2 = !!i2221[5]
  i2220.readDepth = !!i2221[6]
  return i2220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2227 = data
  request.r(i2227[0], i2227[1], 0, i2226, 'shader')
  i2226.pass = i2227[2]
  return i2226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2231 = data
  i2230.name = i2231[0]
  i2230.type = i2231[1]
  i2230.value = new pc.Vec4( i2231[2], i2231[3], i2231[4], i2231[5] )
  i2230.textureValue = i2231[6]
  i2230.shaderPropertyFlag = i2231[7]
  return i2230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2233 = data
  i2232.name = i2233[0]
  request.r(i2233[1], i2233[2], 0, i2232, 'texture')
  i2232.aabb = i2233[3]
  i2232.vertices = i2233[4]
  i2232.triangles = i2233[5]
  i2232.textureRect = UnityEngine.Rect.MinMaxRect(i2233[6], i2233[7], i2233[8], i2233[9])
  i2232.packedRect = UnityEngine.Rect.MinMaxRect(i2233[10], i2233[11], i2233[12], i2233[13])
  i2232.border = new pc.Vec4( i2233[14], i2233[15], i2233[16], i2233[17] )
  i2232.transparency = i2233[18]
  i2232.bounds = i2233[19]
  i2232.pixelsPerUnit = i2233[20]
  i2232.textureWidth = i2233[21]
  i2232.textureHeight = i2233[22]
  i2232.nativeSize = new pc.Vec2( i2233[23], i2233[24] )
  i2232.pivot = new pc.Vec2( i2233[25], i2233[26] )
  i2232.textureRectOffset = new pc.Vec2( i2233[27], i2233[28] )
  return i2232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2235 = data
  i2234.name = i2235[0]
  return i2234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2237 = data
  i2236.name = i2237[0]
  i2236.ascent = i2237[1]
  i2236.originalLineHeight = i2237[2]
  i2236.fontSize = i2237[3]
  var i2239 = i2237[4]
  var i2238 = []
  for(var i = 0; i < i2239.length; i += 1) {
    i2238.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2239[i + 0]) );
  }
  i2236.characterInfo = i2238
  request.r(i2237[5], i2237[6], 0, i2236, 'texture')
  i2236.originalFontSize = i2237[7]
  return i2236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2243 = data
  i2242.index = i2243[0]
  i2242.advance = i2243[1]
  i2242.bearing = i2243[2]
  i2242.glyphWidth = i2243[3]
  i2242.glyphHeight = i2243[4]
  i2242.minX = i2243[5]
  i2242.maxX = i2243[6]
  i2242.minY = i2243[7]
  i2242.maxY = i2243[8]
  i2242.uvBottomLeftX = i2243[9]
  i2242.uvBottomLeftY = i2243[10]
  i2242.uvBottomRightX = i2243[11]
  i2242.uvBottomRightY = i2243[12]
  i2242.uvTopLeftX = i2243[13]
  i2242.uvTopLeftY = i2243[14]
  i2242.uvTopRightX = i2243[15]
  i2242.uvTopRightY = i2243[16]
  return i2242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2245 = data
  i2244.name = i2245[0]
  i2244.bytes64 = i2245[1]
  i2244.data = i2245[2]
  return i2244
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i2246 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i2247 = data
  var i2249 = i2247[0]
  var i2248 = []
  for(var i = 0; i < i2249.length; i += 2) {
  request.r(i2249[i + 0], i2249[i + 1], 2, i2248, '')
  }
  i2246.atlasAssets = i2248
  i2246.scale = i2247[1]
  request.r(i2247[2], i2247[3], 0, i2246, 'skeletonJSON')
  i2246.isUpgradingBlendModeMaterials = !!i2247[4]
  i2246.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i2247[5], i2246.blendModeMaterials)
  var i2251 = i2247[6]
  var i2250 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i2251.length; i += 2) {
  request.r(i2251[i + 0], i2251[i + 1], 1, i2250, '')
  }
  i2246.skeletonDataModifiers = i2250
  var i2253 = i2247[7]
  var i2252 = []
  for(var i = 0; i < i2253.length; i += 1) {
    i2252.push( i2253[i + 0] );
  }
  i2246.fromAnimation = i2252
  var i2255 = i2247[8]
  var i2254 = []
  for(var i = 0; i < i2255.length; i += 1) {
    i2254.push( i2255[i + 0] );
  }
  i2246.toAnimation = i2254
  i2246.duration = i2247[9]
  i2246.defaultMix = i2247[10]
  request.r(i2247[11], i2247[12], 0, i2246, 'controller')
  return i2246
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i2258 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i2259 = data
  i2258.applyAdditiveMaterial = !!i2259[0]
  var i2261 = i2259[1]
  var i2260 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2261[i + 0]));
  }
  i2258.additiveMaterials = i2260
  var i2263 = i2259[2]
  var i2262 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2263[i + 0]));
  }
  i2258.multiplyMaterials = i2262
  var i2265 = i2259[3]
  var i2264 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2265.length; i += 1) {
    i2264.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2265[i + 0]));
  }
  i2258.screenMaterials = i2264
  i2258.requiresBlendModeMaterials = !!i2259[4]
  return i2258
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i2268 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i2269 = data
  i2268.pageName = i2269[0]
  request.r(i2269[1], i2269[2], 0, i2268, 'material')
  return i2268
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i2272 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i2273 = data
  request.r(i2273[0], i2273[1], 0, i2272, 'atlasFile')
  var i2275 = i2273[2]
  var i2274 = []
  for(var i = 0; i < i2275.length; i += 2) {
  request.r(i2275[i + 0], i2275[i + 1], 2, i2274, '')
  }
  i2272.materials = i2274
  i2272.textureLoadingMode = i2273[3]
  request.r(i2273[4], i2273[5], 0, i2272, 'onDemandTextureLoader')
  return i2272
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2278 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2279 = data
  i2278.useSafeMode = !!i2279[0]
  i2278.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2279[1], i2278.safeModeOptions)
  i2278.timeScale = i2279[2]
  i2278.unscaledTimeScale = i2279[3]
  i2278.useSmoothDeltaTime = !!i2279[4]
  i2278.maxSmoothUnscaledTime = i2279[5]
  i2278.rewindCallbackMode = i2279[6]
  i2278.showUnityEditorReport = !!i2279[7]
  i2278.logBehaviour = i2279[8]
  i2278.drawGizmos = !!i2279[9]
  i2278.defaultRecyclable = !!i2279[10]
  i2278.defaultAutoPlay = i2279[11]
  i2278.defaultUpdateType = i2279[12]
  i2278.defaultTimeScaleIndependent = !!i2279[13]
  i2278.defaultEaseType = i2279[14]
  i2278.defaultEaseOvershootOrAmplitude = i2279[15]
  i2278.defaultEasePeriod = i2279[16]
  i2278.defaultAutoKill = !!i2279[17]
  i2278.defaultLoopType = i2279[18]
  i2278.debugMode = !!i2279[19]
  i2278.debugStoreTargetId = !!i2279[20]
  i2278.showPreviewPanel = !!i2279[21]
  i2278.storeSettingsLocation = i2279[22]
  i2278.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2279[23], i2278.modules)
  i2278.createASMDEF = !!i2279[24]
  i2278.showPlayingTweens = !!i2279[25]
  i2278.showPausedTweens = !!i2279[26]
  return i2278
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2280 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2281 = data
  i2280.logBehaviour = i2281[0]
  i2280.nestedTweenFailureBehaviour = i2281[1]
  return i2280
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2282 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2283 = data
  i2282.showPanel = !!i2283[0]
  i2282.audioEnabled = !!i2283[1]
  i2282.physicsEnabled = !!i2283[2]
  i2282.physics2DEnabled = !!i2283[3]
  i2282.spriteEnabled = !!i2283[4]
  i2282.uiEnabled = !!i2283[5]
  i2282.textMeshProEnabled = !!i2283[6]
  i2282.tk2DEnabled = !!i2283[7]
  i2282.deAudioEnabled = !!i2283[8]
  i2282.deUnityExtendedEnabled = !!i2283[9]
  i2282.epoOutlineEnabled = !!i2283[10]
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2285 = data
  var i2287 = i2285[0]
  var i2286 = []
  for(var i = 0; i < i2287.length; i += 1) {
    i2286.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2287[i + 0]) );
  }
  i2284.files = i2286
  i2284.componentToPrefabIds = i2285[1]
  return i2284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2291 = data
  i2290.path = i2291[0]
  request.r(i2291[1], i2291[2], 0, i2290, 'unityObject')
  return i2290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2293 = data
  var i2295 = i2293[0]
  var i2294 = []
  for(var i = 0; i < i2295.length; i += 1) {
    i2294.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2295[i + 0]) );
  }
  i2292.scriptsExecutionOrder = i2294
  var i2297 = i2293[1]
  var i2296 = []
  for(var i = 0; i < i2297.length; i += 1) {
    i2296.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2297[i + 0]) );
  }
  i2292.sortingLayers = i2296
  var i2299 = i2293[2]
  var i2298 = []
  for(var i = 0; i < i2299.length; i += 1) {
    i2298.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2299[i + 0]) );
  }
  i2292.cullingLayers = i2298
  i2292.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2293[3], i2292.timeSettings)
  i2292.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2293[4], i2292.physicsSettings)
  i2292.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2293[5], i2292.physics2DSettings)
  i2292.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2293[6], i2292.qualitySettings)
  i2292.enableRealtimeShadows = !!i2293[7]
  i2292.enableAutoInstancing = !!i2293[8]
  i2292.enableStaticBatching = !!i2293[9]
  i2292.enableDynamicBatching = !!i2293[10]
  i2292.usePreservativeDynamicBatching = !!i2293[11]
  i2292.lightmapEncodingQuality = i2293[12]
  i2292.desiredColorSpace = i2293[13]
  var i2301 = i2293[14]
  var i2300 = []
  for(var i = 0; i < i2301.length; i += 1) {
    i2300.push( i2301[i + 0] );
  }
  i2292.allTags = i2300
  return i2292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2305 = data
  i2304.name = i2305[0]
  i2304.value = i2305[1]
  return i2304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2309 = data
  i2308.id = i2309[0]
  i2308.name = i2309[1]
  i2308.value = i2309[2]
  return i2308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2313 = data
  i2312.id = i2313[0]
  i2312.name = i2313[1]
  return i2312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2315 = data
  i2314.fixedDeltaTime = i2315[0]
  i2314.maximumDeltaTime = i2315[1]
  i2314.timeScale = i2315[2]
  i2314.maximumParticleTimestep = i2315[3]
  return i2314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2316 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2317 = data
  i2316.gravity = new pc.Vec3( i2317[0], i2317[1], i2317[2] )
  i2316.defaultSolverIterations = i2317[3]
  i2316.bounceThreshold = i2317[4]
  i2316.autoSyncTransforms = !!i2317[5]
  i2316.autoSimulation = !!i2317[6]
  var i2319 = i2317[7]
  var i2318 = []
  for(var i = 0; i < i2319.length; i += 1) {
    i2318.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2319[i + 0]) );
  }
  i2316.collisionMatrix = i2318
  return i2316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2323 = data
  i2322.enabled = !!i2323[0]
  i2322.layerId = i2323[1]
  i2322.otherLayerId = i2323[2]
  return i2322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2325 = data
  request.r(i2325[0], i2325[1], 0, i2324, 'material')
  i2324.gravity = new pc.Vec2( i2325[2], i2325[3] )
  i2324.positionIterations = i2325[4]
  i2324.velocityIterations = i2325[5]
  i2324.velocityThreshold = i2325[6]
  i2324.maxLinearCorrection = i2325[7]
  i2324.maxAngularCorrection = i2325[8]
  i2324.maxTranslationSpeed = i2325[9]
  i2324.maxRotationSpeed = i2325[10]
  i2324.baumgarteScale = i2325[11]
  i2324.baumgarteTOIScale = i2325[12]
  i2324.timeToSleep = i2325[13]
  i2324.linearSleepTolerance = i2325[14]
  i2324.angularSleepTolerance = i2325[15]
  i2324.defaultContactOffset = i2325[16]
  i2324.autoSimulation = !!i2325[17]
  i2324.queriesHitTriggers = !!i2325[18]
  i2324.queriesStartInColliders = !!i2325[19]
  i2324.callbacksOnDisable = !!i2325[20]
  i2324.reuseCollisionCallbacks = !!i2325[21]
  i2324.autoSyncTransforms = !!i2325[22]
  var i2327 = i2325[23]
  var i2326 = []
  for(var i = 0; i < i2327.length; i += 1) {
    i2326.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2327[i + 0]) );
  }
  i2324.collisionMatrix = i2326
  return i2324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2331 = data
  i2330.enabled = !!i2331[0]
  i2330.layerId = i2331[1]
  i2330.otherLayerId = i2331[2]
  return i2330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2333 = data
  var i2335 = i2333[0]
  var i2334 = []
  for(var i = 0; i < i2335.length; i += 1) {
    i2334.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2335[i + 0]) );
  }
  i2332.qualityLevels = i2334
  var i2337 = i2333[1]
  var i2336 = []
  for(var i = 0; i < i2337.length; i += 1) {
    i2336.push( i2337[i + 0] );
  }
  i2332.names = i2336
  i2332.shadows = i2333[2]
  i2332.anisotropicFiltering = i2333[3]
  i2332.antiAliasing = i2333[4]
  i2332.lodBias = i2333[5]
  i2332.shadowCascades = i2333[6]
  i2332.shadowDistance = i2333[7]
  i2332.shadowmaskMode = i2333[8]
  i2332.shadowProjection = i2333[9]
  i2332.shadowResolution = i2333[10]
  i2332.softParticles = !!i2333[11]
  i2332.softVegetation = !!i2333[12]
  i2332.activeColorSpace = i2333[13]
  i2332.desiredColorSpace = i2333[14]
  i2332.masterTextureLimit = i2333[15]
  i2332.maxQueuedFrames = i2333[16]
  i2332.particleRaycastBudget = i2333[17]
  i2332.pixelLightCount = i2333[18]
  i2332.realtimeReflectionProbes = !!i2333[19]
  i2332.shadowCascade2Split = i2333[20]
  i2332.shadowCascade4Split = new pc.Vec3( i2333[21], i2333[22], i2333[23] )
  i2332.streamingMipmapsActive = !!i2333[24]
  i2332.vSyncCount = i2333[25]
  i2332.asyncUploadBufferSize = i2333[26]
  i2332.asyncUploadTimeSlice = i2333[27]
  i2332.billboardsFaceCameraPosition = !!i2333[28]
  i2332.shadowNearPlaneOffset = i2333[29]
  i2332.streamingMipmapsMemoryBudget = i2333[30]
  i2332.maximumLODLevel = i2333[31]
  i2332.streamingMipmapsAddAllCameras = !!i2333[32]
  i2332.streamingMipmapsMaxLevelReduction = i2333[33]
  i2332.streamingMipmapsRenderersPerFrame = i2333[34]
  i2332.resolutionScalingFixedDPIFactor = i2333[35]
  i2332.streamingMipmapsMaxFileIORequests = i2333[36]
  i2332.currentQualityLevel = i2333[37]
  return i2332
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"36":[37],"38":[37],"39":[37],"40":[37],"41":[37],"42":[37],"43":[44],"45":[2],"46":[47],"48":[47],"49":[47],"50":[47],"51":[47],"52":[47],"53":[54],"55":[54],"56":[54],"57":[54],"58":[54],"59":[54],"60":[54],"61":[54],"62":[54],"63":[54],"64":[54],"65":[54],"66":[54],"67":[2],"68":[69],"70":[71],"72":[71],"8":[7],"73":[20],"74":[75],"76":[7],"77":[11,7],"78":[69],"20":[11,7],"79":[80,69],"81":[69],"82":[69,83],"84":[47],"85":[54],"86":[75],"87":[88],"89":[90],"91":[2],"92":[93],"94":[7],"95":[69,7],"96":[7,11],"97":[7],"98":[11,7],"99":[69],"100":[11,7],"101":[7],"102":[103],"104":[103],"105":[103],"106":[7],"107":[7],"10":[8],"12":[11,7],"108":[7],"9":[8],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"115":[7],"17":[7],"116":[7],"117":[11,7],"118":[7],"119":[7],"120":[7],"16":[7],"13":[11,7],"121":[7],"122":[5],"123":[5],"6":[5],"124":[5],"125":[2],"126":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","StallGameController","Spine.Unity.SkeletonGraphic","UnityEngine.GameObject","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.CanvasGroup","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "08/04/2026 10:21:04";

Deserializers.lunaDaysRunning = "147.9";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_HuyNQ_TPBT_V05_NgocNDL";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1845";

Deserializers.runtimeAnalysisExcludedMethodsCount = "3907";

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

Deserializers.buildID = "0a69cd0a-eae5-4771-babd-0c3843bfd643";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

