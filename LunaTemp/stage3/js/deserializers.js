var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1940 = root || request.c( 'UnityEngine.JointSpring' )
  var i1941 = data
  i1940.spring = i1941[0]
  i1940.damper = i1941[1]
  i1940.targetPosition = i1941[2]
  return i1940
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1942 = root || request.c( 'UnityEngine.JointMotor' )
  var i1943 = data
  i1942.m_TargetVelocity = i1943[0]
  i1942.m_Force = i1943[1]
  i1942.m_FreeSpin = i1943[2]
  return i1942
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1944 = root || request.c( 'UnityEngine.JointLimits' )
  var i1945 = data
  i1944.m_Min = i1945[0]
  i1944.m_Max = i1945[1]
  i1944.m_Bounciness = i1945[2]
  i1944.m_BounceMinVelocity = i1945[3]
  i1944.m_ContactDistance = i1945[4]
  i1944.minBounce = i1945[5]
  i1944.maxBounce = i1945[6]
  return i1944
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1946 = root || request.c( 'UnityEngine.JointDrive' )
  var i1947 = data
  i1946.m_PositionSpring = i1947[0]
  i1946.m_PositionDamper = i1947[1]
  i1946.m_MaximumForce = i1947[2]
  i1946.m_UseAcceleration = i1947[3]
  return i1946
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1948 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1949 = data
  i1948.m_Spring = i1949[0]
  i1948.m_Damper = i1949[1]
  return i1948
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1950 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1951 = data
  i1950.m_Limit = i1951[0]
  i1950.m_Bounciness = i1951[1]
  i1950.m_ContactDistance = i1951[2]
  return i1950
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1952 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1953 = data
  i1952.m_ExtremumSlip = i1953[0]
  i1952.m_ExtremumValue = i1953[1]
  i1952.m_AsymptoteSlip = i1953[2]
  i1952.m_AsymptoteValue = i1953[3]
  i1952.m_Stiffness = i1953[4]
  return i1952
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1954 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1955 = data
  i1954.m_LowerAngle = i1955[0]
  i1954.m_UpperAngle = i1955[1]
  return i1954
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1956 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1957 = data
  i1956.m_MotorSpeed = i1957[0]
  i1956.m_MaximumMotorTorque = i1957[1]
  return i1956
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1958 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1959 = data
  i1958.m_DampingRatio = i1959[0]
  i1958.m_Frequency = i1959[1]
  i1958.m_Angle = i1959[2]
  return i1958
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1960 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1961 = data
  i1960.m_LowerTranslation = i1961[0]
  i1960.m_UpperTranslation = i1961[1]
  return i1960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1963 = data
  i1962.name = i1963[0]
  i1962.width = i1963[1]
  i1962.height = i1963[2]
  i1962.mipmapCount = i1963[3]
  i1962.anisoLevel = i1963[4]
  i1962.filterMode = i1963[5]
  i1962.hdr = !!i1963[6]
  i1962.format = i1963[7]
  i1962.wrapMode = i1963[8]
  i1962.alphaIsTransparency = !!i1963[9]
  i1962.alphaSource = i1963[10]
  i1962.graphicsFormat = i1963[11]
  i1962.sRGBTexture = !!i1963[12]
  i1962.desiredColorSpace = i1963[13]
  i1962.wrapU = i1963[14]
  i1962.wrapV = i1963[15]
  return i1962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1964 = root || new pc.UnityMaterial()
  var i1965 = data
  i1964.name = i1965[0]
  request.r(i1965[1], i1965[2], 0, i1964, 'shader')
  i1964.renderQueue = i1965[3]
  i1964.enableInstancing = !!i1965[4]
  var i1967 = i1965[5]
  var i1966 = []
  for(var i = 0; i < i1967.length; i += 1) {
    i1966.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1967[i + 0]) );
  }
  i1964.floatParameters = i1966
  var i1969 = i1965[6]
  var i1968 = []
  for(var i = 0; i < i1969.length; i += 1) {
    i1968.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1969[i + 0]) );
  }
  i1964.colorParameters = i1968
  var i1971 = i1965[7]
  var i1970 = []
  for(var i = 0; i < i1971.length; i += 1) {
    i1970.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1971[i + 0]) );
  }
  i1964.vectorParameters = i1970
  var i1973 = i1965[8]
  var i1972 = []
  for(var i = 0; i < i1973.length; i += 1) {
    i1972.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1973[i + 0]) );
  }
  i1964.textureParameters = i1972
  var i1975 = i1965[9]
  var i1974 = []
  for(var i = 0; i < i1975.length; i += 1) {
    i1974.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1975[i + 0]) );
  }
  i1964.materialFlags = i1974
  return i1964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1979 = data
  i1978.name = i1979[0]
  i1978.value = i1979[1]
  return i1978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1983 = data
  i1982.name = i1983[0]
  i1982.value = new pc.Color(i1983[1], i1983[2], i1983[3], i1983[4])
  return i1982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1987 = data
  i1986.name = i1987[0]
  i1986.value = new pc.Vec4( i1987[1], i1987[2], i1987[3], i1987[4] )
  return i1986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1991 = data
  i1990.name = i1991[0]
  request.r(i1991[1], i1991[2], 0, i1990, 'value')
  return i1990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1995 = data
  i1994.name = i1995[0]
  i1994.enabled = !!i1995[1]
  return i1994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1997 = data
  i1996.name = i1997[0]
  i1996.index = i1997[1]
  i1996.startup = !!i1997[2]
  return i1996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1999 = data
  i1998.aspect = i1999[0]
  i1998.orthographic = !!i1999[1]
  i1998.orthographicSize = i1999[2]
  i1998.backgroundColor = new pc.Color(i1999[3], i1999[4], i1999[5], i1999[6])
  i1998.nearClipPlane = i1999[7]
  i1998.farClipPlane = i1999[8]
  i1998.fieldOfView = i1999[9]
  i1998.depth = i1999[10]
  i1998.clearFlags = i1999[11]
  i1998.cullingMask = i1999[12]
  i1998.rect = i1999[13]
  request.r(i1999[14], i1999[15], 0, i1998, 'targetTexture')
  i1998.usePhysicalProperties = !!i1999[16]
  i1998.focalLength = i1999[17]
  i1998.sensorSize = new pc.Vec2( i1999[18], i1999[19] )
  i1998.lensShift = new pc.Vec2( i1999[20], i1999[21] )
  i1998.gateFit = i1999[22]
  i1998.commandBufferCount = i1999[23]
  i1998.cameraType = i1999[24]
  i1998.enabled = !!i1999[25]
  return i1998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2001 = data
  i2000.name = i2001[0]
  i2000.tagId = i2001[1]
  i2000.enabled = !!i2001[2]
  i2000.isStatic = !!i2001[3]
  i2000.layer = i2001[4]
  return i2000
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2002 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2003 = data
  request.r(i2003[0], i2003[1], 0, i2002, 'm_FirstSelected')
  i2002.m_sendNavigationEvents = !!i2003[2]
  i2002.m_DragThreshold = i2003[3]
  return i2002
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2004 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2005 = data
  i2004.m_HorizontalAxis = i2005[0]
  i2004.m_VerticalAxis = i2005[1]
  i2004.m_SubmitButton = i2005[2]
  i2004.m_CancelButton = i2005[3]
  i2004.m_InputActionsPerSecond = i2005[4]
  i2004.m_RepeatDelay = i2005[5]
  i2004.m_ForceModuleActive = !!i2005[6]
  i2004.m_SendPointerHoverToParent = !!i2005[7]
  return i2004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2007 = data
  i2006.pivot = new pc.Vec2( i2007[0], i2007[1] )
  i2006.anchorMin = new pc.Vec2( i2007[2], i2007[3] )
  i2006.anchorMax = new pc.Vec2( i2007[4], i2007[5] )
  i2006.sizeDelta = new pc.Vec2( i2007[6], i2007[7] )
  i2006.anchoredPosition3D = new pc.Vec3( i2007[8], i2007[9], i2007[10] )
  i2006.rotation = new pc.Quat(i2007[11], i2007[12], i2007[13], i2007[14])
  i2006.scale = new pc.Vec3( i2007[15], i2007[16], i2007[17] )
  return i2006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2009 = data
  i2008.planeDistance = i2009[0]
  i2008.referencePixelsPerUnit = i2009[1]
  i2008.isFallbackOverlay = !!i2009[2]
  i2008.renderMode = i2009[3]
  i2008.renderOrder = i2009[4]
  i2008.sortingLayerName = i2009[5]
  i2008.sortingOrder = i2009[6]
  i2008.scaleFactor = i2009[7]
  request.r(i2009[8], i2009[9], 0, i2008, 'worldCamera')
  i2008.overrideSorting = !!i2009[10]
  i2008.pixelPerfect = !!i2009[11]
  i2008.targetDisplay = i2009[12]
  i2008.overridePixelPerfect = !!i2009[13]
  i2008.enabled = !!i2009[14]
  return i2008
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2010 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2011 = data
  i2010.m_UiScaleMode = i2011[0]
  i2010.m_ReferencePixelsPerUnit = i2011[1]
  i2010.m_ScaleFactor = i2011[2]
  i2010.m_ReferenceResolution = new pc.Vec2( i2011[3], i2011[4] )
  i2010.m_ScreenMatchMode = i2011[5]
  i2010.m_MatchWidthOrHeight = i2011[6]
  i2010.m_PhysicalUnit = i2011[7]
  i2010.m_FallbackScreenDPI = i2011[8]
  i2010.m_DefaultSpriteDPI = i2011[9]
  i2010.m_DynamicPixelsPerUnit = i2011[10]
  i2010.m_PresetInfoIsWorld = !!i2011[11]
  return i2010
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2012 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2013 = data
  i2012.m_IgnoreReversedGraphics = !!i2013[0]
  i2012.m_BlockingObjects = i2013[1]
  i2012.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2013[2] )
  return i2012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2015 = data
  i2014.cullTransparentMesh = !!i2015[0]
  return i2014
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2016 = root || request.c( 'UnityEngine.UI.Image' )
  var i2017 = data
  request.r(i2017[0], i2017[1], 0, i2016, 'm_Sprite')
  i2016.m_Type = i2017[2]
  i2016.m_PreserveAspect = !!i2017[3]
  i2016.m_FillCenter = !!i2017[4]
  i2016.m_FillMethod = i2017[5]
  i2016.m_FillAmount = i2017[6]
  i2016.m_FillClockwise = !!i2017[7]
  i2016.m_FillOrigin = i2017[8]
  i2016.m_UseSpriteMesh = !!i2017[9]
  i2016.m_PixelsPerUnitMultiplier = i2017[10]
  request.r(i2017[11], i2017[12], 0, i2016, 'm_Material')
  i2016.m_Maskable = !!i2017[13]
  i2016.m_Color = new pc.Color(i2017[14], i2017[15], i2017[16], i2017[17])
  i2016.m_RaycastTarget = !!i2017[18]
  i2016.m_RaycastPadding = new pc.Vec4( i2017[19], i2017[20], i2017[21], i2017[22] )
  return i2016
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i2018 = root || request.c( 'UnityEngine.UI.Text' )
  var i2019 = data
  i2018.m_FontData = request.d('UnityEngine.UI.FontData', i2019[0], i2018.m_FontData)
  i2018.m_Text = i2019[1]
  request.r(i2019[2], i2019[3], 0, i2018, 'm_Material')
  i2018.m_Maskable = !!i2019[4]
  i2018.m_Color = new pc.Color(i2019[5], i2019[6], i2019[7], i2019[8])
  i2018.m_RaycastTarget = !!i2019[9]
  i2018.m_RaycastPadding = new pc.Vec4( i2019[10], i2019[11], i2019[12], i2019[13] )
  return i2018
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i2020 = root || request.c( 'UnityEngine.UI.FontData' )
  var i2021 = data
  request.r(i2021[0], i2021[1], 0, i2020, 'm_Font')
  i2020.m_FontSize = i2021[2]
  i2020.m_FontStyle = i2021[3]
  i2020.m_BestFit = !!i2021[4]
  i2020.m_MinSize = i2021[5]
  i2020.m_MaxSize = i2021[6]
  i2020.m_Alignment = i2021[7]
  i2020.m_AlignByGeometry = !!i2021[8]
  i2020.m_RichText = !!i2021[9]
  i2020.m_HorizontalOverflow = i2021[10]
  i2020.m_VerticalOverflow = i2021[11]
  i2020.m_LineSpacing = i2021[12]
  return i2020
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i2022 = root || request.c( 'UnityEngine.UI.Slider' )
  var i2023 = data
  request.r(i2023[0], i2023[1], 0, i2022, 'm_FillRect')
  request.r(i2023[2], i2023[3], 0, i2022, 'm_HandleRect')
  i2022.m_Direction = i2023[4]
  i2022.m_MinValue = i2023[5]
  i2022.m_MaxValue = i2023[6]
  i2022.m_WholeNumbers = !!i2023[7]
  i2022.m_Value = i2023[8]
  i2022.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i2023[9], i2022.m_OnValueChanged)
  i2022.m_Navigation = request.d('UnityEngine.UI.Navigation', i2023[10], i2022.m_Navigation)
  i2022.m_Transition = i2023[11]
  i2022.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2023[12], i2022.m_Colors)
  i2022.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2023[13], i2022.m_SpriteState)
  i2022.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2023[14], i2022.m_AnimationTriggers)
  i2022.m_Interactable = !!i2023[15]
  request.r(i2023[16], i2023[17], 0, i2022, 'm_TargetGraphic')
  return i2022
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i2024 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i2025 = data
  i2024.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2025[0], i2024.m_PersistentCalls)
  return i2024
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2026 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2027 = data
  var i2029 = i2027[0]
  var i2028 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2029.length; i += 1) {
    i2028.add(request.d('UnityEngine.Events.PersistentCall', i2029[i + 0]));
  }
  i2026.m_Calls = i2028
  return i2026
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2032 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2033 = data
  request.r(i2033[0], i2033[1], 0, i2032, 'm_Target')
  i2032.m_TargetAssemblyTypeName = i2033[2]
  i2032.m_MethodName = i2033[3]
  i2032.m_Mode = i2033[4]
  i2032.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2033[5], i2032.m_Arguments)
  i2032.m_CallState = i2033[6]
  return i2032
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2034 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2035 = data
  i2034.m_Mode = i2035[0]
  i2034.m_WrapAround = !!i2035[1]
  request.r(i2035[2], i2035[3], 0, i2034, 'm_SelectOnUp')
  request.r(i2035[4], i2035[5], 0, i2034, 'm_SelectOnDown')
  request.r(i2035[6], i2035[7], 0, i2034, 'm_SelectOnLeft')
  request.r(i2035[8], i2035[9], 0, i2034, 'm_SelectOnRight')
  return i2034
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2036 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2037 = data
  i2036.m_NormalColor = new pc.Color(i2037[0], i2037[1], i2037[2], i2037[3])
  i2036.m_HighlightedColor = new pc.Color(i2037[4], i2037[5], i2037[6], i2037[7])
  i2036.m_PressedColor = new pc.Color(i2037[8], i2037[9], i2037[10], i2037[11])
  i2036.m_SelectedColor = new pc.Color(i2037[12], i2037[13], i2037[14], i2037[15])
  i2036.m_DisabledColor = new pc.Color(i2037[16], i2037[17], i2037[18], i2037[19])
  i2036.m_ColorMultiplier = i2037[20]
  i2036.m_FadeDuration = i2037[21]
  return i2036
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2038 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2039 = data
  request.r(i2039[0], i2039[1], 0, i2038, 'm_HighlightedSprite')
  request.r(i2039[2], i2039[3], 0, i2038, 'm_PressedSprite')
  request.r(i2039[4], i2039[5], 0, i2038, 'm_SelectedSprite')
  request.r(i2039[6], i2039[7], 0, i2038, 'm_DisabledSprite')
  return i2038
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2040 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2041 = data
  i2040.m_NormalTrigger = i2041[0]
  i2040.m_HighlightedTrigger = i2041[1]
  i2040.m_PressedTrigger = i2041[2]
  i2040.m_SelectedTrigger = i2041[3]
  i2040.m_DisabledTrigger = i2041[4]
  return i2040
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2042 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2043 = data
  i2042.m_ShowMaskGraphic = !!i2043[0]
  return i2042
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i2044 = root || request.c( 'DriveGameController' )
  var i2045 = data
  request.r(i2045[0], i2045[1], 0, i2044, 'LevelRoot')
  request.r(i2045[2], i2045[3], 0, i2044, 'DragLayer')
  var i2047 = i2045[4]
  var i2046 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i2047.length; i += 1) {
    i2046.add(request.d('DriveStep', i2047[i + 0]));
  }
  i2044.Steps = i2046
  i2044.ReturnTime = i2045[5]
  i2044.BaseSkin = i2045[6]
  i2044.StrictOrder = !!i2045[7]
  var i2049 = i2045[8]
  var i2048 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.RectTransform')))
  for(var i = 0; i < i2049.length; i += 2) {
  request.r(i2049[i + 0], i2049[i + 1], 1, i2048, '')
  }
  i2044.DragPool = i2048
  request.r(i2045[9], i2045[10], 0, i2044, 'CurrentStepText')
  request.r(i2045[11], i2045[12], 0, i2044, 'MaxStepText')
  request.r(i2045[13], i2045[14], 0, i2044, 'Slider')
  i2044.FillSliderByProgress = !!i2045[15]
  request.r(i2045[16], i2045[17], 0, i2044, 'WinFrame')
  request.r(i2045[18], i2045[19], 0, i2044, 'FailFrame')
  i2044.WinDelay = i2045[20]
  i2044.FailDelay = i2045[21]
  request.r(i2045[22], i2045[23], 0, i2044, 'HintButton')
  request.r(i2045[24], i2045[25], 0, i2044, 'HintCountText')
  i2044.HintCount = i2045[26]
  request.r(i2045[27], i2045[28], 0, i2044, 'Hand')
  i2044.TutorialStepIndex = i2045[29]
  i2044.DragCountTime = i2045[30]
  i2044.IdleHintDelay = i2045[31]
  request.r(i2045[32], i2045[33], 0, i2044, 'DefaultPickupSfx')
  i2044.ComicBlockTime = i2045[34]
  i2044.ComicChatDelays = i2045[35]
  i2044.ComicBgFade = i2045[36]
  i2044.ComicChatPop = i2045[37]
  i2044.ComicEndDelay = i2045[38]
  i2044.WinNoComicTime = i2045[39]
  return i2044
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i2052 = root || request.c( 'DriveStep' )
  var i2053 = data
  i2052.Name = i2053[0]
  i2052.IsTap = !!i2053[1]
  request.r(i2053[2], i2053[3], 0, i2052, 'Drag')
  request.r(i2053[4], i2053[5], 0, i2052, 'Target')
  i2052.LockTime = i2053[6]
  var i2055 = i2053[7]
  var i2054 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2055.length; i += 2) {
  request.r(i2055[i + 0], i2055[i + 1], 1, i2054, '')
  }
  i2052.ShowWhileDragging = i2054
  var i2057 = i2053[8]
  var i2056 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i2057.length; i += 2) {
  request.r(i2057[i + 0], i2057[i + 1], 1, i2056, '')
  }
  i2052.HideWhileDragging = i2056
  request.r(i2053[9], i2053[10], 0, i2052, 'PickupSkeleton')
  i2052.PickupAnim = i2053[11]
  i2052.RestoreAnim = i2053[12]
  i2052.PickupSkin = i2053[13]
  i2052.RestoreSkin = i2053[14]
  var i2059 = i2053[15]
  var i2058 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i2059.length; i += 1) {
    i2058.add(request.d('DriveToggle', i2059[i + 0]));
  }
  i2052.Toggles = i2058
  var i2061 = i2053[16]
  var i2060 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i2061.length; i += 1) {
    i2060.add(request.d('DriveAnim', i2061[i + 0]));
  }
  i2052.Anims = i2060
  var i2063 = i2053[17]
  var i2062 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i2063.length; i += 1) {
    i2062.add(request.d('DriveSkinPart', i2063[i + 0]));
  }
  i2052.SkinParts = i2062
  var i2065 = i2053[18]
  var i2064 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i2065.length; i += 1) {
    i2064.add(request.d('DriveFade', i2065[i + 0]));
  }
  i2052.Fades = i2064
  var i2067 = i2053[19]
  var i2066 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i2067.length; i += 1) {
    i2066.add(request.d('DriveMove', i2067[i + 0]));
  }
  i2052.Moves = i2066
  var i2069 = i2053[20]
  var i2068 = new (System.Collections.Generic.List$1(Bridge.ns('DriveScale')))
  for(var i = 0; i < i2069.length; i += 1) {
    i2068.add(request.d('DriveScale', i2069[i + 0]));
  }
  i2052.Scales = i2068
  var i2071 = i2053[21]
  var i2070 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i2071.length; i += 1) {
    i2070.add(request.d('DriveSfx', i2071[i + 0]));
  }
  i2052.Sfx = i2070
  return i2052
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i2076 = root || request.c( 'DriveToggle' )
  var i2077 = data
  request.r(i2077[0], i2077[1], 0, i2076, 'Target')
  i2076.On = !!i2077[2]
  i2076.Delay = i2077[3]
  return i2076
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i2080 = root || request.c( 'DriveAnim' )
  var i2081 = data
  request.r(i2081[0], i2081[1], 0, i2080, 'Skeleton')
  i2080.Delay = i2081[2]
  i2080.Anim = i2081[3]
  i2080.Time = i2081[4]
  i2080.Then = i2081[5]
  i2080.ThenTime = i2081[6]
  i2080.Next = i2081[7]
  i2080.Once = !!i2081[8]
  return i2080
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i2084 = root || request.c( 'DriveSkinPart' )
  var i2085 = data
  request.r(i2085[0], i2085[1], 0, i2084, 'Skeleton')
  i2084.Part = i2085[2]
  i2084.Wear = !!i2085[3]
  i2084.Delay = i2085[4]
  return i2084
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i2088 = root || request.c( 'DriveFade' )
  var i2089 = data
  request.r(i2089[0], i2089[1], 0, i2088, 'Target')
  i2088.Delay = i2089[2]
  i2088.Duration = i2089[3]
  i2088.To = i2089[4]
  return i2088
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i2092 = root || request.c( 'DriveMove' )
  var i2093 = data
  request.r(i2093[0], i2093[1], 0, i2092, 'Target')
  i2092.Delay = i2093[2]
  i2092.To = new pc.Vec2( i2093[3], i2093[4] )
  i2092.Duration = i2093[5]
  i2092.Ease = i2093[6]
  return i2092
}

Deserializers["DriveScale"] = function (request, data, root) {
  var i2096 = root || request.c( 'DriveScale' )
  var i2097 = data
  request.r(i2097[0], i2097[1], 0, i2096, 'Target')
  i2096.Delay = i2097[2]
  i2096.To = new pc.Vec3( i2097[3], i2097[4], i2097[5] )
  i2096.Duration = i2097[6]
  i2096.Ease = i2097[7]
  return i2096
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i2100 = root || request.c( 'DriveSfx' )
  var i2101 = data
  request.r(i2101[0], i2101[1], 0, i2100, 'Clip')
  i2100.Delay = i2101[2]
  return i2100
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i2104 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i2105 = data
  request.r(i2105[0], i2105[1], 0, i2104, 'skeletonDataAsset')
  request.r(i2105[2], i2105[3], 0, i2104, 'additiveMaterial')
  request.r(i2105[4], i2105[5], 0, i2104, 'multiplyMaterial')
  request.r(i2105[6], i2105[7], 0, i2104, 'screenMaterial')
  i2104.forceAdditiveMaterial = !!i2105[8]
  i2104.initialSkinName = i2105[9]
  i2104.initialFlipX = !!i2105[10]
  i2104.initialFlipY = !!i2105[11]
  i2104.startingAnimation = i2105[12]
  i2104.startingLoop = !!i2105[13]
  i2104.timeScale = i2105[14]
  i2104.freeze = !!i2105[15]
  i2104.layoutScaleMode = i2105[16]
  i2104.updateWhenInvisible = i2105[17]
  i2104.allowMultipleCanvasRenderers = !!i2105[18]
  var i2107 = i2105[19]
  var i2106 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i2107.length; i += 2) {
  request.r(i2107[i + 0], i2107[i + 1], 1, i2106, '')
  }
  i2104.canvasRenderers = i2106
  i2104.enableSeparatorSlots = !!i2105[20]
  i2104.updateSeparatorPartLocation = !!i2105[21]
  i2104.updateSeparatorPartScale = !!i2105[22]
  i2104.disableMeshAssignmentOnOverride = !!i2105[23]
  i2104.m_SkeletonColor = new pc.Color(i2105[24], i2105[25], i2105[26], i2105[27])
  i2104.referenceSize = new pc.Vec2( i2105[28], i2105[29] )
  i2104.pivotOffset = new pc.Vec2( i2105[30], i2105[31] )
  i2104.referenceScale = i2105[32]
  i2104.layoutScale = i2105[33]
  i2104.rectTransformSize = new pc.Vec2( i2105[34], i2105[35] )
  i2104.editReferenceRect = !!i2105[36]
  var i2109 = i2105[37]
  var i2108 = []
  for(var i = 0; i < i2109.length; i += 1) {
    i2108.push( i2109[i + 0] );
  }
  i2104.separatorSlotNames = i2108
  var i2111 = i2105[38]
  var i2110 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2111.length; i += 2) {
  request.r(i2111[i + 0], i2111[i + 1], 1, i2110, '')
  }
  i2104.separatorParts = i2110
  i2104.physicsPositionInheritanceFactor = new pc.Vec2( i2105[39], i2105[40] )
  i2104.physicsRotationInheritanceFactor = i2105[41]
  request.r(i2105[42], i2105[43], 0, i2104, 'physicsMovementRelativeTo')
  i2104.meshGenerator = request.d('Spine.Unity.MeshGenerator', i2105[44], i2104.meshGenerator)
  i2104.updateTiming = i2105[45]
  i2104.unscaledTime = !!i2105[46]
  request.r(i2105[47], i2105[48], 0, i2104, 'm_Material')
  i2104.m_Maskable = !!i2105[49]
  i2104.m_Color = new pc.Color(i2105[50], i2105[51], i2105[52], i2105[53])
  i2104.m_RaycastTarget = !!i2105[54]
  i2104.m_RaycastPadding = new pc.Vec4( i2105[55], i2105[56], i2105[57], i2105[58] )
  return i2104
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i2118 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i2119 = data
  i2118.settings = request.d('Spine.Unity.MeshGenerator+Settings', i2119[0], i2118.settings)
  return i2118
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i2120 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i2121 = data
  i2120.useClipping = !!i2121[0]
  i2120.zSpacing = i2121[1]
  i2120.tintBlack = !!i2121[2]
  i2120.canvasGroupCompatible = !!i2121[3]
  i2120.pmaVertexColors = !!i2121[4]
  i2120.addNormals = !!i2121[5]
  i2120.calculateTangents = !!i2121[6]
  i2120.immutableTriangles = !!i2121[7]
  return i2120
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2122 = root || request.c( 'UnityEngine.UI.Button' )
  var i2123 = data
  i2122.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2123[0], i2122.m_OnClick)
  i2122.m_Navigation = request.d('UnityEngine.UI.Navigation', i2123[1], i2122.m_Navigation)
  i2122.m_Transition = i2123[2]
  i2122.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2123[3], i2122.m_Colors)
  i2122.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2123[4], i2122.m_SpriteState)
  i2122.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2123[5], i2122.m_AnimationTriggers)
  i2122.m_Interactable = !!i2123[6]
  request.r(i2123[7], i2123[8], 0, i2122, 'm_TargetGraphic')
  return i2122
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2124 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2125 = data
  i2124.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2125[0], i2124.m_PersistentCalls)
  return i2124
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i2126 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i2127 = data
  i2126.targetIsSelf = !!i2127[0]
  request.r(i2127[1], i2127[2], 0, i2126, 'targetGO')
  i2126.tweenTargetIsTargetGO = !!i2127[3]
  i2126.delay = i2127[4]
  i2126.duration = i2127[5]
  i2126.easeType = i2127[6]
  i2126.easeCurve = new pc.AnimationCurve( { keys_flow: i2127[7] } )
  i2126.loopType = i2127[8]
  i2126.loops = i2127[9]
  i2126.id = i2127[10]
  i2126.isRelative = !!i2127[11]
  i2126.isFrom = !!i2127[12]
  i2126.isIndependentUpdate = !!i2127[13]
  i2126.autoKill = !!i2127[14]
  i2126.autoGenerate = !!i2127[15]
  i2126.isActive = !!i2127[16]
  i2126.isValid = !!i2127[17]
  request.r(i2127[18], i2127[19], 0, i2126, 'target')
  i2126.animationType = i2127[20]
  i2126.targetType = i2127[21]
  i2126.forcedTargetType = i2127[22]
  i2126.autoPlay = !!i2127[23]
  i2126.useTargetAsV3 = !!i2127[24]
  i2126.endValueFloat = i2127[25]
  i2126.endValueV3 = new pc.Vec3( i2127[26], i2127[27], i2127[28] )
  i2126.endValueV2 = new pc.Vec2( i2127[29], i2127[30] )
  i2126.endValueColor = new pc.Color(i2127[31], i2127[32], i2127[33], i2127[34])
  i2126.endValueString = i2127[35]
  i2126.endValueRect = UnityEngine.Rect.MinMaxRect(i2127[36], i2127[37], i2127[38], i2127[39])
  request.r(i2127[40], i2127[41], 0, i2126, 'endValueTransform')
  i2126.optionalBool0 = !!i2127[42]
  i2126.optionalBool1 = !!i2127[43]
  i2126.optionalFloat0 = i2127[44]
  i2126.optionalInt0 = i2127[45]
  i2126.optionalRotationMode = i2127[46]
  i2126.optionalScrambleMode = i2127[47]
  i2126.optionalShakeRandomnessMode = i2127[48]
  i2126.optionalString = i2127[49]
  i2126.updateType = i2127[50]
  i2126.isSpeedBased = !!i2127[51]
  i2126.hasOnStart = !!i2127[52]
  i2126.hasOnPlay = !!i2127[53]
  i2126.hasOnUpdate = !!i2127[54]
  i2126.hasOnStepComplete = !!i2127[55]
  i2126.hasOnComplete = !!i2127[56]
  i2126.hasOnTweenCreated = !!i2127[57]
  i2126.hasOnRewind = !!i2127[58]
  i2126.onStart = request.d('UnityEngine.Events.UnityEvent', i2127[59], i2126.onStart)
  i2126.onPlay = request.d('UnityEngine.Events.UnityEvent', i2127[60], i2126.onPlay)
  i2126.onUpdate = request.d('UnityEngine.Events.UnityEvent', i2127[61], i2126.onUpdate)
  i2126.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i2127[62], i2126.onStepComplete)
  i2126.onComplete = request.d('UnityEngine.Events.UnityEvent', i2127[63], i2126.onComplete)
  i2126.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i2127[64], i2126.onTweenCreated)
  i2126.onRewind = request.d('UnityEngine.Events.UnityEvent', i2127[65], i2126.onRewind)
  return i2126
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i2128 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i2129 = data
  i2128.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2129[0], i2128.m_PersistentCalls)
  return i2128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2131 = data
  request.r(i2131[0], i2131[1], 0, i2130, 'clip')
  request.r(i2131[2], i2131[3], 0, i2130, 'outputAudioMixerGroup')
  i2130.playOnAwake = !!i2131[4]
  i2130.loop = !!i2131[5]
  i2130.time = i2131[6]
  i2130.volume = i2131[7]
  i2130.pitch = i2131[8]
  i2130.enabled = !!i2131[9]
  return i2130
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2132 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2133 = data
  request.r(i2133[0], i2133[1], 0, i2132, 'm_ObjectArgument')
  i2132.m_ObjectArgumentAssemblyTypeName = i2133[2]
  i2132.m_IntArgument = i2133[3]
  i2132.m_FloatArgument = i2133[4]
  i2132.m_StringArgument = i2133[5]
  i2132.m_BoolArgument = !!i2133[6]
  return i2132
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i2134 = root || request.c( 'LayoutController' )
  var i2135 = data
  request.r(i2135[0], i2135[1], 0, i2134, 'CTA')
  i2134.hide = !!i2135[2]
  return i2134
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2136 = root || request.c( 'AudioController' )
  var i2137 = data
  request.r(i2137[0], i2137[1], 0, i2136, 'BGM')
  request.r(i2137[2], i2137[3], 0, i2136, 'musicSource')
  request.r(i2137[4], i2137[5], 0, i2136, 'SFXPool')
  return i2136
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2138 = root || request.c( 'LunaController' )
  var i2139 = data
  i2138.TimePlay = i2139[0]
  i2138.CountPlay = i2139[1]
  i2138.DragCountTime = i2139[2]
  i2138.AppLovin = !!i2139[3]
  i2138.IdleHintDelay = i2139[4]
  i2138.LevelTextValue = i2139[5]
  i2138.TitleTextValue = i2139[6]
  i2138.BGColor = new pc.Color(i2139[7], i2139[8], i2139[9], i2139[10])
  i2138.GameBGColor = new pc.Color(i2139[11], i2139[12], i2139[13], i2139[14])
  i2138.LevelTextColor = new pc.Color(i2139[15], i2139[16], i2139[17], i2139[18])
  i2138.TitleTextColor = new pc.Color(i2139[19], i2139[20], i2139[21], i2139[22])
  i2138.SubBGColor = new pc.Color(i2139[23], i2139[24], i2139[25], i2139[26])
  request.r(i2139[27], i2139[28], 0, i2138, 'time')
  request.r(i2139[29], i2139[30], 0, i2138, 'BGImage')
  request.r(i2139[31], i2139[32], 0, i2138, 'GameBGImage')
  request.r(i2139[33], i2139[34], 0, i2138, 'levelText')
  request.r(i2139[35], i2139[36], 0, i2138, 'titleText')
  request.r(i2139[37], i2139[38], 0, i2138, 'subBG')
  request.r(i2139[39], i2139[40], 0, i2138, 'endCard')
  var i2141 = i2139[41]
  var i2140 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2141.length; i += 2) {
  request.r(i2141[i + 0], i2141[i + 1], 1, i2140, '')
  }
  i2138.CTA = i2140
  i2138.count = i2139[42]
  return i2138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2145 = data
  i2144.ambientIntensity = i2145[0]
  i2144.reflectionIntensity = i2145[1]
  i2144.ambientMode = i2145[2]
  i2144.ambientLight = new pc.Color(i2145[3], i2145[4], i2145[5], i2145[6])
  i2144.ambientSkyColor = new pc.Color(i2145[7], i2145[8], i2145[9], i2145[10])
  i2144.ambientGroundColor = new pc.Color(i2145[11], i2145[12], i2145[13], i2145[14])
  i2144.ambientEquatorColor = new pc.Color(i2145[15], i2145[16], i2145[17], i2145[18])
  i2144.fogColor = new pc.Color(i2145[19], i2145[20], i2145[21], i2145[22])
  i2144.fogEndDistance = i2145[23]
  i2144.fogStartDistance = i2145[24]
  i2144.fogDensity = i2145[25]
  i2144.fog = !!i2145[26]
  request.r(i2145[27], i2145[28], 0, i2144, 'skybox')
  i2144.fogMode = i2145[29]
  var i2147 = i2145[30]
  var i2146 = []
  for(var i = 0; i < i2147.length; i += 1) {
    i2146.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2147[i + 0]) );
  }
  i2144.lightmaps = i2146
  i2144.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2145[31], i2144.lightProbes)
  i2144.lightmapsMode = i2145[32]
  i2144.mixedBakeMode = i2145[33]
  i2144.environmentLightingMode = i2145[34]
  i2144.ambientProbe = new pc.SphericalHarmonicsL2(i2145[35])
  request.r(i2145[36], i2145[37], 0, i2144, 'customReflection')
  request.r(i2145[38], i2145[39], 0, i2144, 'defaultReflection')
  i2144.defaultReflectionMode = i2145[40]
  i2144.defaultReflectionResolution = i2145[41]
  i2144.sunLightObjectId = i2145[42]
  i2144.pixelLightCount = i2145[43]
  i2144.defaultReflectionHDR = !!i2145[44]
  i2144.hasLightDataAsset = !!i2145[45]
  i2144.hasManualGenerate = !!i2145[46]
  return i2144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2151 = data
  request.r(i2151[0], i2151[1], 0, i2150, 'lightmapColor')
  request.r(i2151[2], i2151[3], 0, i2150, 'lightmapDirection')
  request.r(i2151[4], i2151[5], 0, i2150, 'shadowMask')
  return i2150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2152 = root || new UnityEngine.LightProbes()
  var i2153 = data
  return i2152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2161 = data
  var i2163 = i2161[0]
  var i2162 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2163.length; i += 1) {
    i2162.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2163[i + 0]));
  }
  i2160.ShaderCompilationErrors = i2162
  i2160.name = i2161[1]
  i2160.guid = i2161[2]
  var i2165 = i2161[3]
  var i2164 = []
  for(var i = 0; i < i2165.length; i += 1) {
    i2164.push( i2165[i + 0] );
  }
  i2160.shaderDefinedKeywords = i2164
  var i2167 = i2161[4]
  var i2166 = []
  for(var i = 0; i < i2167.length; i += 1) {
    i2166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2167[i + 0]) );
  }
  i2160.passes = i2166
  var i2169 = i2161[5]
  var i2168 = []
  for(var i = 0; i < i2169.length; i += 1) {
    i2168.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2169[i + 0]) );
  }
  i2160.usePasses = i2168
  var i2171 = i2161[6]
  var i2170 = []
  for(var i = 0; i < i2171.length; i += 1) {
    i2170.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2171[i + 0]) );
  }
  i2160.defaultParameterValues = i2170
  request.r(i2161[7], i2161[8], 0, i2160, 'unityFallbackShader')
  i2160.readDepth = !!i2161[9]
  i2160.hasDepthOnlyPass = !!i2161[10]
  i2160.isCreatedByShaderGraph = !!i2161[11]
  i2160.disableBatching = !!i2161[12]
  i2160.compiled = !!i2161[13]
  return i2160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2175 = data
  i2174.shaderName = i2175[0]
  i2174.errorMessage = i2175[1]
  return i2174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2178 = root || new pc.UnityShaderPass()
  var i2179 = data
  i2178.id = i2179[0]
  i2178.subShaderIndex = i2179[1]
  i2178.name = i2179[2]
  i2178.passType = i2179[3]
  i2178.grabPassTextureName = i2179[4]
  i2178.usePass = !!i2179[5]
  i2178.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[6], i2178.zTest)
  i2178.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[7], i2178.zWrite)
  i2178.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[8], i2178.culling)
  i2178.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2179[9], i2178.blending)
  i2178.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2179[10], i2178.alphaBlending)
  i2178.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[11], i2178.colorWriteMask)
  i2178.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[12], i2178.offsetUnits)
  i2178.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[13], i2178.offsetFactor)
  i2178.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[14], i2178.stencilRef)
  i2178.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[15], i2178.stencilReadMask)
  i2178.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2179[16], i2178.stencilWriteMask)
  i2178.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2179[17], i2178.stencilOp)
  i2178.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2179[18], i2178.stencilOpFront)
  i2178.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2179[19], i2178.stencilOpBack)
  var i2181 = i2179[20]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2181[i + 0]) );
  }
  i2178.tags = i2180
  var i2183 = i2179[21]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( i2183[i + 0] );
  }
  i2178.passDefinedKeywords = i2182
  var i2185 = i2179[22]
  var i2184 = []
  for(var i = 0; i < i2185.length; i += 1) {
    i2184.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2185[i + 0]) );
  }
  i2178.passDefinedKeywordGroups = i2184
  var i2187 = i2179[23]
  var i2186 = []
  for(var i = 0; i < i2187.length; i += 1) {
    i2186.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2187[i + 0]) );
  }
  i2178.variants = i2186
  var i2189 = i2179[24]
  var i2188 = []
  for(var i = 0; i < i2189.length; i += 1) {
    i2188.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2189[i + 0]) );
  }
  i2178.excludedVariants = i2188
  i2178.hasDepthReader = !!i2179[25]
  return i2178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2191 = data
  i2190.val = i2191[0]
  i2190.name = i2191[1]
  return i2190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2193 = data
  i2192.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2193[0], i2192.src)
  i2192.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2193[1], i2192.dst)
  i2192.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2193[2], i2192.op)
  return i2192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2195 = data
  i2194.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2195[0], i2194.pass)
  i2194.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2195[1], i2194.fail)
  i2194.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2195[2], i2194.zFail)
  i2194.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2195[3], i2194.comp)
  return i2194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2199 = data
  i2198.name = i2199[0]
  i2198.value = i2199[1]
  return i2198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2203 = data
  var i2205 = i2203[0]
  var i2204 = []
  for(var i = 0; i < i2205.length; i += 1) {
    i2204.push( i2205[i + 0] );
  }
  i2202.keywords = i2204
  i2202.hasDiscard = !!i2203[1]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2209 = data
  i2208.passId = i2209[0]
  i2208.subShaderIndex = i2209[1]
  var i2211 = i2209[2]
  var i2210 = []
  for(var i = 0; i < i2211.length; i += 1) {
    i2210.push( i2211[i + 0] );
  }
  i2208.keywords = i2210
  i2208.vertexProgram = i2209[3]
  i2208.fragmentProgram = i2209[4]
  i2208.exportedForWebGl2 = !!i2209[5]
  i2208.readDepth = !!i2209[6]
  return i2208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2215 = data
  request.r(i2215[0], i2215[1], 0, i2214, 'shader')
  i2214.pass = i2215[2]
  return i2214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2219 = data
  i2218.name = i2219[0]
  i2218.type = i2219[1]
  i2218.value = new pc.Vec4( i2219[2], i2219[3], i2219[4], i2219[5] )
  i2218.textureValue = i2219[6]
  i2218.shaderPropertyFlag = i2219[7]
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2221 = data
  i2220.name = i2221[0]
  request.r(i2221[1], i2221[2], 0, i2220, 'texture')
  i2220.aabb = i2221[3]
  i2220.vertices = i2221[4]
  i2220.triangles = i2221[5]
  i2220.textureRect = UnityEngine.Rect.MinMaxRect(i2221[6], i2221[7], i2221[8], i2221[9])
  i2220.packedRect = UnityEngine.Rect.MinMaxRect(i2221[10], i2221[11], i2221[12], i2221[13])
  i2220.border = new pc.Vec4( i2221[14], i2221[15], i2221[16], i2221[17] )
  i2220.transparency = i2221[18]
  i2220.bounds = i2221[19]
  i2220.pixelsPerUnit = i2221[20]
  i2220.textureWidth = i2221[21]
  i2220.textureHeight = i2221[22]
  i2220.nativeSize = new pc.Vec2( i2221[23], i2221[24] )
  i2220.pivot = new pc.Vec2( i2221[25], i2221[26] )
  i2220.textureRectOffset = new pc.Vec2( i2221[27], i2221[28] )
  return i2220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2223 = data
  i2222.name = i2223[0]
  return i2222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i2224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i2225 = data
  i2224.name = i2225[0]
  i2224.ascent = i2225[1]
  i2224.originalLineHeight = i2225[2]
  i2224.fontSize = i2225[3]
  var i2227 = i2225[4]
  var i2226 = []
  for(var i = 0; i < i2227.length; i += 1) {
    i2226.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i2227[i + 0]) );
  }
  i2224.characterInfo = i2226
  request.r(i2225[5], i2225[6], 0, i2224, 'texture')
  i2224.originalFontSize = i2225[7]
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i2230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i2231 = data
  i2230.index = i2231[0]
  i2230.advance = i2231[1]
  i2230.bearing = i2231[2]
  i2230.glyphWidth = i2231[3]
  i2230.glyphHeight = i2231[4]
  i2230.minX = i2231[5]
  i2230.maxX = i2231[6]
  i2230.minY = i2231[7]
  i2230.maxY = i2231[8]
  i2230.uvBottomLeftX = i2231[9]
  i2230.uvBottomLeftY = i2231[10]
  i2230.uvBottomRightX = i2231[11]
  i2230.uvBottomRightY = i2231[12]
  i2230.uvTopLeftX = i2231[13]
  i2230.uvTopLeftY = i2231[14]
  i2230.uvTopRightX = i2231[15]
  i2230.uvTopRightY = i2231[16]
  return i2230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2233 = data
  i2232.name = i2233[0]
  i2232.bytes64 = i2233[1]
  i2232.data = i2233[2]
  return i2232
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i2234 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i2235 = data
  var i2237 = i2235[0]
  var i2236 = []
  for(var i = 0; i < i2237.length; i += 2) {
  request.r(i2237[i + 0], i2237[i + 1], 2, i2236, '')
  }
  i2234.atlasAssets = i2236
  i2234.scale = i2235[1]
  request.r(i2235[2], i2235[3], 0, i2234, 'skeletonJSON')
  i2234.isUpgradingBlendModeMaterials = !!i2235[4]
  i2234.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i2235[5], i2234.blendModeMaterials)
  var i2239 = i2235[6]
  var i2238 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i2239.length; i += 2) {
  request.r(i2239[i + 0], i2239[i + 1], 1, i2238, '')
  }
  i2234.skeletonDataModifiers = i2238
  var i2241 = i2235[7]
  var i2240 = []
  for(var i = 0; i < i2241.length; i += 1) {
    i2240.push( i2241[i + 0] );
  }
  i2234.fromAnimation = i2240
  var i2243 = i2235[8]
  var i2242 = []
  for(var i = 0; i < i2243.length; i += 1) {
    i2242.push( i2243[i + 0] );
  }
  i2234.toAnimation = i2242
  i2234.duration = i2235[9]
  i2234.defaultMix = i2235[10]
  request.r(i2235[11], i2235[12], 0, i2234, 'controller')
  return i2234
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i2246 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i2247 = data
  i2246.applyAdditiveMaterial = !!i2247[0]
  var i2249 = i2247[1]
  var i2248 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2249.length; i += 1) {
    i2248.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2249[i + 0]));
  }
  i2246.additiveMaterials = i2248
  var i2251 = i2247[2]
  var i2250 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2251.length; i += 1) {
    i2250.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2251[i + 0]));
  }
  i2246.multiplyMaterials = i2250
  var i2253 = i2247[3]
  var i2252 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i2253.length; i += 1) {
    i2252.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i2253[i + 0]));
  }
  i2246.screenMaterials = i2252
  i2246.requiresBlendModeMaterials = !!i2247[4]
  return i2246
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i2256 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i2257 = data
  i2256.pageName = i2257[0]
  request.r(i2257[1], i2257[2], 0, i2256, 'material')
  return i2256
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i2260 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i2261 = data
  request.r(i2261[0], i2261[1], 0, i2260, 'atlasFile')
  var i2263 = i2261[2]
  var i2262 = []
  for(var i = 0; i < i2263.length; i += 2) {
  request.r(i2263[i + 0], i2263[i + 1], 2, i2262, '')
  }
  i2260.materials = i2262
  i2260.textureLoadingMode = i2261[3]
  request.r(i2261[4], i2261[5], 0, i2260, 'onDemandTextureLoader')
  return i2260
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2266 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2267 = data
  i2266.useSafeMode = !!i2267[0]
  i2266.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2267[1], i2266.safeModeOptions)
  i2266.timeScale = i2267[2]
  i2266.unscaledTimeScale = i2267[3]
  i2266.useSmoothDeltaTime = !!i2267[4]
  i2266.maxSmoothUnscaledTime = i2267[5]
  i2266.rewindCallbackMode = i2267[6]
  i2266.showUnityEditorReport = !!i2267[7]
  i2266.logBehaviour = i2267[8]
  i2266.drawGizmos = !!i2267[9]
  i2266.defaultRecyclable = !!i2267[10]
  i2266.defaultAutoPlay = i2267[11]
  i2266.defaultUpdateType = i2267[12]
  i2266.defaultTimeScaleIndependent = !!i2267[13]
  i2266.defaultEaseType = i2267[14]
  i2266.defaultEaseOvershootOrAmplitude = i2267[15]
  i2266.defaultEasePeriod = i2267[16]
  i2266.defaultAutoKill = !!i2267[17]
  i2266.defaultLoopType = i2267[18]
  i2266.debugMode = !!i2267[19]
  i2266.debugStoreTargetId = !!i2267[20]
  i2266.showPreviewPanel = !!i2267[21]
  i2266.storeSettingsLocation = i2267[22]
  i2266.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2267[23], i2266.modules)
  i2266.createASMDEF = !!i2267[24]
  i2266.showPlayingTweens = !!i2267[25]
  i2266.showPausedTweens = !!i2267[26]
  return i2266
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2268 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2269 = data
  i2268.logBehaviour = i2269[0]
  i2268.nestedTweenFailureBehaviour = i2269[1]
  return i2268
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2270 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2271 = data
  i2270.showPanel = !!i2271[0]
  i2270.audioEnabled = !!i2271[1]
  i2270.physicsEnabled = !!i2271[2]
  i2270.physics2DEnabled = !!i2271[3]
  i2270.spriteEnabled = !!i2271[4]
  i2270.uiEnabled = !!i2271[5]
  i2270.textMeshProEnabled = !!i2271[6]
  i2270.tk2DEnabled = !!i2271[7]
  i2270.deAudioEnabled = !!i2271[8]
  i2270.deUnityExtendedEnabled = !!i2271[9]
  i2270.epoOutlineEnabled = !!i2271[10]
  return i2270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2273 = data
  var i2275 = i2273[0]
  var i2274 = []
  for(var i = 0; i < i2275.length; i += 1) {
    i2274.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2275[i + 0]) );
  }
  i2272.files = i2274
  i2272.componentToPrefabIds = i2273[1]
  return i2272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2279 = data
  i2278.path = i2279[0]
  request.r(i2279[1], i2279[2], 0, i2278, 'unityObject')
  return i2278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2281 = data
  var i2283 = i2281[0]
  var i2282 = []
  for(var i = 0; i < i2283.length; i += 1) {
    i2282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2283[i + 0]) );
  }
  i2280.scriptsExecutionOrder = i2282
  var i2285 = i2281[1]
  var i2284 = []
  for(var i = 0; i < i2285.length; i += 1) {
    i2284.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2285[i + 0]) );
  }
  i2280.sortingLayers = i2284
  var i2287 = i2281[2]
  var i2286 = []
  for(var i = 0; i < i2287.length; i += 1) {
    i2286.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2287[i + 0]) );
  }
  i2280.cullingLayers = i2286
  i2280.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2281[3], i2280.timeSettings)
  i2280.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2281[4], i2280.physicsSettings)
  i2280.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2281[5], i2280.physics2DSettings)
  i2280.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2281[6], i2280.qualitySettings)
  i2280.enableRealtimeShadows = !!i2281[7]
  i2280.enableAutoInstancing = !!i2281[8]
  i2280.enableStaticBatching = !!i2281[9]
  i2280.enableDynamicBatching = !!i2281[10]
  i2280.usePreservativeDynamicBatching = !!i2281[11]
  i2280.lightmapEncodingQuality = i2281[12]
  i2280.desiredColorSpace = i2281[13]
  var i2289 = i2281[14]
  var i2288 = []
  for(var i = 0; i < i2289.length; i += 1) {
    i2288.push( i2289[i + 0] );
  }
  i2280.allTags = i2288
  return i2280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2293 = data
  i2292.name = i2293[0]
  i2292.value = i2293[1]
  return i2292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2297 = data
  i2296.id = i2297[0]
  i2296.name = i2297[1]
  i2296.value = i2297[2]
  return i2296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2301 = data
  i2300.id = i2301[0]
  i2300.name = i2301[1]
  return i2300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2303 = data
  i2302.fixedDeltaTime = i2303[0]
  i2302.maximumDeltaTime = i2303[1]
  i2302.timeScale = i2303[2]
  i2302.maximumParticleTimestep = i2303[3]
  return i2302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2305 = data
  i2304.gravity = new pc.Vec3( i2305[0], i2305[1], i2305[2] )
  i2304.defaultSolverIterations = i2305[3]
  i2304.bounceThreshold = i2305[4]
  i2304.autoSyncTransforms = !!i2305[5]
  i2304.autoSimulation = !!i2305[6]
  var i2307 = i2305[7]
  var i2306 = []
  for(var i = 0; i < i2307.length; i += 1) {
    i2306.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2307[i + 0]) );
  }
  i2304.collisionMatrix = i2306
  return i2304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2311 = data
  i2310.enabled = !!i2311[0]
  i2310.layerId = i2311[1]
  i2310.otherLayerId = i2311[2]
  return i2310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2313 = data
  request.r(i2313[0], i2313[1], 0, i2312, 'material')
  i2312.gravity = new pc.Vec2( i2313[2], i2313[3] )
  i2312.positionIterations = i2313[4]
  i2312.velocityIterations = i2313[5]
  i2312.velocityThreshold = i2313[6]
  i2312.maxLinearCorrection = i2313[7]
  i2312.maxAngularCorrection = i2313[8]
  i2312.maxTranslationSpeed = i2313[9]
  i2312.maxRotationSpeed = i2313[10]
  i2312.baumgarteScale = i2313[11]
  i2312.baumgarteTOIScale = i2313[12]
  i2312.timeToSleep = i2313[13]
  i2312.linearSleepTolerance = i2313[14]
  i2312.angularSleepTolerance = i2313[15]
  i2312.defaultContactOffset = i2313[16]
  i2312.autoSimulation = !!i2313[17]
  i2312.queriesHitTriggers = !!i2313[18]
  i2312.queriesStartInColliders = !!i2313[19]
  i2312.callbacksOnDisable = !!i2313[20]
  i2312.reuseCollisionCallbacks = !!i2313[21]
  i2312.autoSyncTransforms = !!i2313[22]
  var i2315 = i2313[23]
  var i2314 = []
  for(var i = 0; i < i2315.length; i += 1) {
    i2314.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2315[i + 0]) );
  }
  i2312.collisionMatrix = i2314
  return i2312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2319 = data
  i2318.enabled = !!i2319[0]
  i2318.layerId = i2319[1]
  i2318.otherLayerId = i2319[2]
  return i2318
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2321 = data
  var i2323 = i2321[0]
  var i2322 = []
  for(var i = 0; i < i2323.length; i += 1) {
    i2322.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2323[i + 0]) );
  }
  i2320.qualityLevels = i2322
  var i2325 = i2321[1]
  var i2324 = []
  for(var i = 0; i < i2325.length; i += 1) {
    i2324.push( i2325[i + 0] );
  }
  i2320.names = i2324
  i2320.shadows = i2321[2]
  i2320.anisotropicFiltering = i2321[3]
  i2320.antiAliasing = i2321[4]
  i2320.lodBias = i2321[5]
  i2320.shadowCascades = i2321[6]
  i2320.shadowDistance = i2321[7]
  i2320.shadowmaskMode = i2321[8]
  i2320.shadowProjection = i2321[9]
  i2320.shadowResolution = i2321[10]
  i2320.softParticles = !!i2321[11]
  i2320.softVegetation = !!i2321[12]
  i2320.activeColorSpace = i2321[13]
  i2320.desiredColorSpace = i2321[14]
  i2320.masterTextureLimit = i2321[15]
  i2320.maxQueuedFrames = i2321[16]
  i2320.particleRaycastBudget = i2321[17]
  i2320.pixelLightCount = i2321[18]
  i2320.realtimeReflectionProbes = !!i2321[19]
  i2320.shadowCascade2Split = i2321[20]
  i2320.shadowCascade4Split = new pc.Vec3( i2321[21], i2321[22], i2321[23] )
  i2320.streamingMipmapsActive = !!i2321[24]
  i2320.vSyncCount = i2321[25]
  i2320.asyncUploadBufferSize = i2321[26]
  i2320.asyncUploadTimeSlice = i2321[27]
  i2320.billboardsFaceCameraPosition = !!i2321[28]
  i2320.shadowNearPlaneOffset = i2321[29]
  i2320.streamingMipmapsMemoryBudget = i2321[30]
  i2320.maximumLODLevel = i2321[31]
  i2320.streamingMipmapsAddAllCameras = !!i2321[32]
  i2320.streamingMipmapsMaxLevelReduction = i2321[33]
  i2320.streamingMipmapsRenderersPerFrame = i2321[34]
  i2320.resolutionScalingFixedDPIFactor = i2321[35]
  i2320.streamingMipmapsMaxFileIORequests = i2321[36]
  i2320.currentQualityLevel = i2321[37]
  return i2320
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"35":[36],"37":[36],"38":[36],"39":[36],"40":[36],"41":[36],"42":[43],"44":[2],"45":[46],"47":[46],"48":[46],"49":[46],"50":[46],"51":[46],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[53],"61":[53],"62":[53],"63":[53],"64":[53],"65":[53],"66":[2],"67":[68],"69":[70],"71":[70],"8":[7],"72":[21],"73":[74],"75":[7],"76":[11,7],"77":[68],"21":[11,7],"78":[79,68],"80":[68],"81":[68,82],"83":[46],"84":[53],"85":[74],"86":[87],"88":[89],"90":[2],"91":[92],"93":[7],"94":[68,7],"95":[7,11],"96":[7],"97":[11,7],"98":[68],"99":[11,7],"100":[7],"101":[102],"103":[102],"104":[102],"105":[7],"106":[7],"10":[8],"12":[11,7],"107":[7],"9":[8],"108":[7],"109":[7],"110":[7],"111":[7],"112":[7],"113":[7],"114":[7],"17":[7],"115":[7],"116":[11,7],"117":[7],"118":[7],"119":[7],"16":[7],"13":[11,7],"120":[7],"121":[5],"122":[5],"6":[5],"123":[5],"124":[2],"125":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","UnityEngine.MonoBehaviour","DriveGameController","UnityEngine.GameObject","Spine.Unity.SkeletonGraphic","UnityEngine.AudioClip","UnityEngine.UI.Button","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","DG.Tweening.DOTweenAnimation","UnityEngine.AudioSource","LayoutController","AudioController","UnityEngine.Transform","LunaController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonSubmeshGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonRenderer","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1926";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4835";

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

Deserializers.buildID = "76a26271-2787-4e17-a8eb-dfe898ddaebc";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

