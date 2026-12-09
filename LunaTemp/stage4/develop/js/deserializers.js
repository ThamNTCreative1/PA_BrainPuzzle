var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1380 = root || request.c( 'UnityEngine.JointSpring' )
  var i1381 = data
  i1380.spring = i1381[0]
  i1380.damper = i1381[1]
  i1380.targetPosition = i1381[2]
  return i1380
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1382 = root || request.c( 'UnityEngine.JointMotor' )
  var i1383 = data
  i1382.m_TargetVelocity = i1383[0]
  i1382.m_Force = i1383[1]
  i1382.m_FreeSpin = i1383[2]
  return i1382
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1384 = root || request.c( 'UnityEngine.JointLimits' )
  var i1385 = data
  i1384.m_Min = i1385[0]
  i1384.m_Max = i1385[1]
  i1384.m_Bounciness = i1385[2]
  i1384.m_BounceMinVelocity = i1385[3]
  i1384.m_ContactDistance = i1385[4]
  i1384.minBounce = i1385[5]
  i1384.maxBounce = i1385[6]
  return i1384
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1386 = root || request.c( 'UnityEngine.JointDrive' )
  var i1387 = data
  i1386.m_PositionSpring = i1387[0]
  i1386.m_PositionDamper = i1387[1]
  i1386.m_MaximumForce = i1387[2]
  i1386.m_UseAcceleration = i1387[3]
  return i1386
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1388 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1389 = data
  i1388.m_Spring = i1389[0]
  i1388.m_Damper = i1389[1]
  return i1388
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1390 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1391 = data
  i1390.m_Limit = i1391[0]
  i1390.m_Bounciness = i1391[1]
  i1390.m_ContactDistance = i1391[2]
  return i1390
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1392 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1393 = data
  i1392.m_ExtremumSlip = i1393[0]
  i1392.m_ExtremumValue = i1393[1]
  i1392.m_AsymptoteSlip = i1393[2]
  i1392.m_AsymptoteValue = i1393[3]
  i1392.m_Stiffness = i1393[4]
  return i1392
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1394 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1395 = data
  i1394.m_LowerAngle = i1395[0]
  i1394.m_UpperAngle = i1395[1]
  return i1394
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1396 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1397 = data
  i1396.m_MotorSpeed = i1397[0]
  i1396.m_MaximumMotorTorque = i1397[1]
  return i1396
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1398 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1399 = data
  i1398.m_DampingRatio = i1399[0]
  i1398.m_Frequency = i1399[1]
  i1398.m_Angle = i1399[2]
  return i1398
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1400 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1401 = data
  i1400.m_LowerTranslation = i1401[0]
  i1400.m_UpperTranslation = i1401[1]
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1403 = data
  i1402.name = i1403[0]
  i1402.width = i1403[1]
  i1402.height = i1403[2]
  i1402.mipmapCount = i1403[3]
  i1402.anisoLevel = i1403[4]
  i1402.filterMode = i1403[5]
  i1402.hdr = !!i1403[6]
  i1402.format = i1403[7]
  i1402.wrapMode = i1403[8]
  i1402.alphaIsTransparency = !!i1403[9]
  i1402.alphaSource = i1403[10]
  i1402.graphicsFormat = i1403[11]
  i1402.sRGBTexture = !!i1403[12]
  i1402.desiredColorSpace = i1403[13]
  i1402.wrapU = i1403[14]
  i1402.wrapV = i1403[15]
  return i1402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1404 = root || new pc.UnityMaterial()
  var i1405 = data
  i1404.name = i1405[0]
  request.r(i1405[1], i1405[2], 0, i1404, 'shader')
  i1404.renderQueue = i1405[3]
  i1404.enableInstancing = !!i1405[4]
  var i1407 = i1405[5]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1407[i + 0]) );
  }
  i1404.floatParameters = i1406
  var i1409 = i1405[6]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1409[i + 0]) );
  }
  i1404.colorParameters = i1408
  var i1411 = i1405[7]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1411[i + 0]) );
  }
  i1404.vectorParameters = i1410
  var i1413 = i1405[8]
  var i1412 = []
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1413[i + 0]) );
  }
  i1404.textureParameters = i1412
  var i1415 = i1405[9]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1415[i + 0]) );
  }
  i1404.materialFlags = i1414
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1419 = data
  i1418.name = i1419[0]
  i1418.value = i1419[1]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1423 = data
  i1422.name = i1423[0]
  i1422.value = new pc.Color(i1423[1], i1423[2], i1423[3], i1423[4])
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1427 = data
  i1426.name = i1427[0]
  i1426.value = new pc.Vec4( i1427[1], i1427[2], i1427[3], i1427[4] )
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1431 = data
  i1430.name = i1431[0]
  request.r(i1431[1], i1431[2], 0, i1430, 'value')
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1435 = data
  i1434.name = i1435[0]
  i1434.enabled = !!i1435[1]
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1437 = data
  i1436.name = i1437[0]
  i1436.index = i1437[1]
  i1436.startup = !!i1437[2]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1439 = data
  i1438.aspect = i1439[0]
  i1438.orthographic = !!i1439[1]
  i1438.orthographicSize = i1439[2]
  i1438.backgroundColor = new pc.Color(i1439[3], i1439[4], i1439[5], i1439[6])
  i1438.nearClipPlane = i1439[7]
  i1438.farClipPlane = i1439[8]
  i1438.fieldOfView = i1439[9]
  i1438.depth = i1439[10]
  i1438.clearFlags = i1439[11]
  i1438.cullingMask = i1439[12]
  i1438.rect = i1439[13]
  request.r(i1439[14], i1439[15], 0, i1438, 'targetTexture')
  i1438.usePhysicalProperties = !!i1439[16]
  i1438.focalLength = i1439[17]
  i1438.sensorSize = new pc.Vec2( i1439[18], i1439[19] )
  i1438.lensShift = new pc.Vec2( i1439[20], i1439[21] )
  i1438.gateFit = i1439[22]
  i1438.commandBufferCount = i1439[23]
  i1438.cameraType = i1439[24]
  i1438.enabled = !!i1439[25]
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1441 = data
  i1440.name = i1441[0]
  i1440.tagId = i1441[1]
  i1440.enabled = !!i1441[2]
  i1440.isStatic = !!i1441[3]
  i1440.layer = i1441[4]
  return i1440
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1442 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1443 = data
  request.r(i1443[0], i1443[1], 0, i1442, 'm_FirstSelected')
  i1442.m_sendNavigationEvents = !!i1443[2]
  i1442.m_DragThreshold = i1443[3]
  return i1442
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1444 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1445 = data
  i1444.m_HorizontalAxis = i1445[0]
  i1444.m_VerticalAxis = i1445[1]
  i1444.m_SubmitButton = i1445[2]
  i1444.m_CancelButton = i1445[3]
  i1444.m_InputActionsPerSecond = i1445[4]
  i1444.m_RepeatDelay = i1445[5]
  i1444.m_ForceModuleActive = !!i1445[6]
  i1444.m_SendPointerHoverToParent = !!i1445[7]
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1447 = data
  i1446.pivot = new pc.Vec2( i1447[0], i1447[1] )
  i1446.anchorMin = new pc.Vec2( i1447[2], i1447[3] )
  i1446.anchorMax = new pc.Vec2( i1447[4], i1447[5] )
  i1446.sizeDelta = new pc.Vec2( i1447[6], i1447[7] )
  i1446.anchoredPosition3D = new pc.Vec3( i1447[8], i1447[9], i1447[10] )
  i1446.rotation = new pc.Quat(i1447[11], i1447[12], i1447[13], i1447[14])
  i1446.scale = new pc.Vec3( i1447[15], i1447[16], i1447[17] )
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1449 = data
  i1448.planeDistance = i1449[0]
  i1448.referencePixelsPerUnit = i1449[1]
  i1448.isFallbackOverlay = !!i1449[2]
  i1448.renderMode = i1449[3]
  i1448.renderOrder = i1449[4]
  i1448.sortingLayerName = i1449[5]
  i1448.sortingOrder = i1449[6]
  i1448.scaleFactor = i1449[7]
  request.r(i1449[8], i1449[9], 0, i1448, 'worldCamera')
  i1448.overrideSorting = !!i1449[10]
  i1448.pixelPerfect = !!i1449[11]
  i1448.targetDisplay = i1449[12]
  i1448.overridePixelPerfect = !!i1449[13]
  i1448.enabled = !!i1449[14]
  return i1448
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1450 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1451 = data
  i1450.m_UiScaleMode = i1451[0]
  i1450.m_ReferencePixelsPerUnit = i1451[1]
  i1450.m_ScaleFactor = i1451[2]
  i1450.m_ReferenceResolution = new pc.Vec2( i1451[3], i1451[4] )
  i1450.m_ScreenMatchMode = i1451[5]
  i1450.m_MatchWidthOrHeight = i1451[6]
  i1450.m_PhysicalUnit = i1451[7]
  i1450.m_FallbackScreenDPI = i1451[8]
  i1450.m_DefaultSpriteDPI = i1451[9]
  i1450.m_DynamicPixelsPerUnit = i1451[10]
  i1450.m_PresetInfoIsWorld = !!i1451[11]
  return i1450
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1452 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1453 = data
  i1452.m_IgnoreReversedGraphics = !!i1453[0]
  i1452.m_BlockingObjects = i1453[1]
  i1452.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1453[2] )
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1455 = data
  i1454.cullTransparentMesh = !!i1455[0]
  return i1454
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1456 = root || request.c( 'UnityEngine.UI.Image' )
  var i1457 = data
  request.r(i1457[0], i1457[1], 0, i1456, 'm_Sprite')
  i1456.m_Type = i1457[2]
  i1456.m_PreserveAspect = !!i1457[3]
  i1456.m_FillCenter = !!i1457[4]
  i1456.m_FillMethod = i1457[5]
  i1456.m_FillAmount = i1457[6]
  i1456.m_FillClockwise = !!i1457[7]
  i1456.m_FillOrigin = i1457[8]
  i1456.m_UseSpriteMesh = !!i1457[9]
  i1456.m_PixelsPerUnitMultiplier = i1457[10]
  request.r(i1457[11], i1457[12], 0, i1456, 'm_Material')
  i1456.m_Maskable = !!i1457[13]
  i1456.m_Color = new pc.Color(i1457[14], i1457[15], i1457[16], i1457[17])
  i1456.m_RaycastTarget = !!i1457[18]
  i1456.m_RaycastPadding = new pc.Vec4( i1457[19], i1457[20], i1457[21], i1457[22] )
  return i1456
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1458 = root || request.c( 'UnityEngine.UI.Text' )
  var i1459 = data
  i1458.m_FontData = request.d('UnityEngine.UI.FontData', i1459[0], i1458.m_FontData)
  i1458.m_Text = i1459[1]
  request.r(i1459[2], i1459[3], 0, i1458, 'm_Material')
  i1458.m_Maskable = !!i1459[4]
  i1458.m_Color = new pc.Color(i1459[5], i1459[6], i1459[7], i1459[8])
  i1458.m_RaycastTarget = !!i1459[9]
  i1458.m_RaycastPadding = new pc.Vec4( i1459[10], i1459[11], i1459[12], i1459[13] )
  return i1458
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1460 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1461 = data
  request.r(i1461[0], i1461[1], 0, i1460, 'm_Font')
  i1460.m_FontSize = i1461[2]
  i1460.m_FontStyle = i1461[3]
  i1460.m_BestFit = !!i1461[4]
  i1460.m_MinSize = i1461[5]
  i1460.m_MaxSize = i1461[6]
  i1460.m_Alignment = i1461[7]
  i1460.m_AlignByGeometry = !!i1461[8]
  i1460.m_RichText = !!i1461[9]
  i1460.m_HorizontalOverflow = i1461[10]
  i1460.m_VerticalOverflow = i1461[11]
  i1460.m_LineSpacing = i1461[12]
  return i1460
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1462 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1463 = data
  request.r(i1463[0], i1463[1], 0, i1462, 'm_FillRect')
  request.r(i1463[2], i1463[3], 0, i1462, 'm_HandleRect')
  i1462.m_Direction = i1463[4]
  i1462.m_MinValue = i1463[5]
  i1462.m_MaxValue = i1463[6]
  i1462.m_WholeNumbers = !!i1463[7]
  i1462.m_Value = i1463[8]
  i1462.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1463[9], i1462.m_OnValueChanged)
  i1462.m_Navigation = request.d('UnityEngine.UI.Navigation', i1463[10], i1462.m_Navigation)
  i1462.m_Transition = i1463[11]
  i1462.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1463[12], i1462.m_Colors)
  i1462.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1463[13], i1462.m_SpriteState)
  i1462.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1463[14], i1462.m_AnimationTriggers)
  i1462.m_Interactable = !!i1463[15]
  request.r(i1463[16], i1463[17], 0, i1462, 'm_TargetGraphic')
  return i1462
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1464 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1465 = data
  i1464.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1465[0], i1464.m_PersistentCalls)
  return i1464
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1466 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1467 = data
  var i1469 = i1467[0]
  var i1468 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1469.length; i += 1) {
    i1468.add(request.d('UnityEngine.Events.PersistentCall', i1469[i + 0]));
  }
  i1466.m_Calls = i1468
  return i1466
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1472 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1473 = data
  request.r(i1473[0], i1473[1], 0, i1472, 'm_Target')
  i1472.m_TargetAssemblyTypeName = i1473[2]
  i1472.m_MethodName = i1473[3]
  i1472.m_Mode = i1473[4]
  i1472.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1473[5], i1472.m_Arguments)
  i1472.m_CallState = i1473[6]
  return i1472
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1474 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1475 = data
  i1474.m_Mode = i1475[0]
  i1474.m_WrapAround = !!i1475[1]
  request.r(i1475[2], i1475[3], 0, i1474, 'm_SelectOnUp')
  request.r(i1475[4], i1475[5], 0, i1474, 'm_SelectOnDown')
  request.r(i1475[6], i1475[7], 0, i1474, 'm_SelectOnLeft')
  request.r(i1475[8], i1475[9], 0, i1474, 'm_SelectOnRight')
  return i1474
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1476 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1477 = data
  i1476.m_NormalColor = new pc.Color(i1477[0], i1477[1], i1477[2], i1477[3])
  i1476.m_HighlightedColor = new pc.Color(i1477[4], i1477[5], i1477[6], i1477[7])
  i1476.m_PressedColor = new pc.Color(i1477[8], i1477[9], i1477[10], i1477[11])
  i1476.m_SelectedColor = new pc.Color(i1477[12], i1477[13], i1477[14], i1477[15])
  i1476.m_DisabledColor = new pc.Color(i1477[16], i1477[17], i1477[18], i1477[19])
  i1476.m_ColorMultiplier = i1477[20]
  i1476.m_FadeDuration = i1477[21]
  return i1476
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1478 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1479 = data
  request.r(i1479[0], i1479[1], 0, i1478, 'm_HighlightedSprite')
  request.r(i1479[2], i1479[3], 0, i1478, 'm_PressedSprite')
  request.r(i1479[4], i1479[5], 0, i1478, 'm_SelectedSprite')
  request.r(i1479[6], i1479[7], 0, i1478, 'm_DisabledSprite')
  return i1478
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1480 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1481 = data
  i1480.m_NormalTrigger = i1481[0]
  i1480.m_HighlightedTrigger = i1481[1]
  i1480.m_PressedTrigger = i1481[2]
  i1480.m_SelectedTrigger = i1481[3]
  i1480.m_DisabledTrigger = i1481[4]
  return i1480
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1482 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1483 = data
  i1482.m_ShowMaskGraphic = !!i1483[0]
  return i1482
}

Deserializers["DriveGameController"] = function (request, data, root) {
  var i1484 = root || request.c( 'DriveGameController' )
  var i1485 = data
  request.r(i1485[0], i1485[1], 0, i1484, 'LevelRoot')
  request.r(i1485[2], i1485[3], 0, i1484, 'DragLayer')
  var i1487 = i1485[4]
  var i1486 = new (System.Collections.Generic.List$1(Bridge.ns('DriveStep')))
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.add(request.d('DriveStep', i1487[i + 0]));
  }
  i1484.Steps = i1486
  i1484.ReturnTime = i1485[5]
  i1484.BaseSkin = i1485[6]
  i1484.StrictOrder = !!i1485[7]
  request.r(i1485[8], i1485[9], 0, i1484, 'CurrentStepText')
  request.r(i1485[10], i1485[11], 0, i1484, 'MaxStepText')
  request.r(i1485[12], i1485[13], 0, i1484, 'Slider')
  i1484.FillSliderByProgress = !!i1485[14]
  request.r(i1485[15], i1485[16], 0, i1484, 'WinFrame')
  request.r(i1485[17], i1485[18], 0, i1484, 'FailFrame')
  i1484.WinDelay = i1485[19]
  i1484.FailDelay = i1485[20]
  request.r(i1485[21], i1485[22], 0, i1484, 'HintButton')
  request.r(i1485[23], i1485[24], 0, i1484, 'HintCountText')
  i1484.HintCount = i1485[25]
  request.r(i1485[26], i1485[27], 0, i1484, 'Hand')
  i1484.TutorialStepIndex = i1485[28]
  request.r(i1485[29], i1485[30], 0, i1484, 'DefaultPickupSfx')
  i1484.ComicBlockTime = i1485[31]
  i1484.ComicChatDelays = i1485[32]
  i1484.ComicBgFade = i1485[33]
  i1484.ComicChatPop = i1485[34]
  i1484.ComicEndDelay = i1485[35]
  i1484.WinNoComicTime = i1485[36]
  return i1484
}

Deserializers["DriveStep"] = function (request, data, root) {
  var i1490 = root || request.c( 'DriveStep' )
  var i1491 = data
  i1490.Name = i1491[0]
  i1490.IsTap = !!i1491[1]
  request.r(i1491[2], i1491[3], 0, i1490, 'Drag')
  request.r(i1491[4], i1491[5], 0, i1490, 'Target')
  i1490.LockTime = i1491[6]
  var i1493 = i1491[7]
  var i1492 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1493.length; i += 2) {
  request.r(i1493[i + 0], i1493[i + 1], 1, i1492, '')
  }
  i1490.ShowWhileDragging = i1492
  var i1495 = i1491[8]
  var i1494 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1495.length; i += 2) {
  request.r(i1495[i + 0], i1495[i + 1], 1, i1494, '')
  }
  i1490.HideWhileDragging = i1494
  var i1497 = i1491[9]
  var i1496 = new (System.Collections.Generic.List$1(Bridge.ns('DriveToggle')))
  for(var i = 0; i < i1497.length; i += 1) {
    i1496.add(request.d('DriveToggle', i1497[i + 0]));
  }
  i1490.Toggles = i1496
  var i1499 = i1491[10]
  var i1498 = new (System.Collections.Generic.List$1(Bridge.ns('DriveAnim')))
  for(var i = 0; i < i1499.length; i += 1) {
    i1498.add(request.d('DriveAnim', i1499[i + 0]));
  }
  i1490.Anims = i1498
  var i1501 = i1491[11]
  var i1500 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSkinPart')))
  for(var i = 0; i < i1501.length; i += 1) {
    i1500.add(request.d('DriveSkinPart', i1501[i + 0]));
  }
  i1490.SkinParts = i1500
  var i1503 = i1491[12]
  var i1502 = new (System.Collections.Generic.List$1(Bridge.ns('DriveFade')))
  for(var i = 0; i < i1503.length; i += 1) {
    i1502.add(request.d('DriveFade', i1503[i + 0]));
  }
  i1490.Fades = i1502
  var i1505 = i1491[13]
  var i1504 = new (System.Collections.Generic.List$1(Bridge.ns('DriveMove')))
  for(var i = 0; i < i1505.length; i += 1) {
    i1504.add(request.d('DriveMove', i1505[i + 0]));
  }
  i1490.Moves = i1504
  var i1507 = i1491[14]
  var i1506 = new (System.Collections.Generic.List$1(Bridge.ns('DriveSfx')))
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.add(request.d('DriveSfx', i1507[i + 0]));
  }
  i1490.Sfx = i1506
  return i1490
}

Deserializers["DriveToggle"] = function (request, data, root) {
  var i1512 = root || request.c( 'DriveToggle' )
  var i1513 = data
  request.r(i1513[0], i1513[1], 0, i1512, 'Target')
  i1512.On = !!i1513[2]
  i1512.Delay = i1513[3]
  return i1512
}

Deserializers["DriveAnim"] = function (request, data, root) {
  var i1516 = root || request.c( 'DriveAnim' )
  var i1517 = data
  request.r(i1517[0], i1517[1], 0, i1516, 'Skeleton')
  i1516.Delay = i1517[2]
  i1516.Anim = i1517[3]
  i1516.Time = i1517[4]
  i1516.Then = i1517[5]
  i1516.ThenTime = i1517[6]
  i1516.Next = i1517[7]
  return i1516
}

Deserializers["DriveSkinPart"] = function (request, data, root) {
  var i1520 = root || request.c( 'DriveSkinPart' )
  var i1521 = data
  request.r(i1521[0], i1521[1], 0, i1520, 'Skeleton')
  i1520.Part = i1521[2]
  i1520.Wear = !!i1521[3]
  i1520.Delay = i1521[4]
  return i1520
}

Deserializers["DriveFade"] = function (request, data, root) {
  var i1524 = root || request.c( 'DriveFade' )
  var i1525 = data
  request.r(i1525[0], i1525[1], 0, i1524, 'Target')
  i1524.Delay = i1525[2]
  i1524.Duration = i1525[3]
  return i1524
}

Deserializers["DriveMove"] = function (request, data, root) {
  var i1528 = root || request.c( 'DriveMove' )
  var i1529 = data
  request.r(i1529[0], i1529[1], 0, i1528, 'Target')
  i1528.Delay = i1529[2]
  i1528.To = new pc.Vec2( i1529[3], i1529[4] )
  i1528.Duration = i1529[5]
  i1528.Ease = i1529[6]
  return i1528
}

Deserializers["DriveSfx"] = function (request, data, root) {
  var i1532 = root || request.c( 'DriveSfx' )
  var i1533 = data
  request.r(i1533[0], i1533[1], 0, i1532, 'Clip')
  i1532.Delay = i1533[2]
  return i1532
}

Deserializers["UnityEngine.UI.RectMask2D"] = function (request, data, root) {
  var i1534 = root || request.c( 'UnityEngine.UI.RectMask2D' )
  var i1535 = data
  i1534.m_Padding = new pc.Vec4( i1535[0], i1535[1], i1535[2], i1535[3] )
  i1534.m_Softness = new pc.Vec2( i1535[4], i1535[5] )
  return i1534
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1536 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1537 = data
  request.r(i1537[0], i1537[1], 0, i1536, 'skeletonDataAsset')
  request.r(i1537[2], i1537[3], 0, i1536, 'additiveMaterial')
  request.r(i1537[4], i1537[5], 0, i1536, 'multiplyMaterial')
  request.r(i1537[6], i1537[7], 0, i1536, 'screenMaterial')
  i1536.forceAdditiveMaterial = !!i1537[8]
  i1536.initialSkinName = i1537[9]
  i1536.initialFlipX = !!i1537[10]
  i1536.initialFlipY = !!i1537[11]
  i1536.startingAnimation = i1537[12]
  i1536.startingLoop = !!i1537[13]
  i1536.timeScale = i1537[14]
  i1536.freeze = !!i1537[15]
  i1536.layoutScaleMode = i1537[16]
  i1536.updateWhenInvisible = i1537[17]
  i1536.allowMultipleCanvasRenderers = !!i1537[18]
  var i1539 = i1537[19]
  var i1538 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1539.length; i += 2) {
  request.r(i1539[i + 0], i1539[i + 1], 1, i1538, '')
  }
  i1536.canvasRenderers = i1538
  i1536.enableSeparatorSlots = !!i1537[20]
  i1536.updateSeparatorPartLocation = !!i1537[21]
  i1536.updateSeparatorPartScale = !!i1537[22]
  i1536.disableMeshAssignmentOnOverride = !!i1537[23]
  i1536.m_SkeletonColor = new pc.Color(i1537[24], i1537[25], i1537[26], i1537[27])
  i1536.referenceSize = new pc.Vec2( i1537[28], i1537[29] )
  i1536.pivotOffset = new pc.Vec2( i1537[30], i1537[31] )
  i1536.referenceScale = i1537[32]
  i1536.layoutScale = i1537[33]
  i1536.rectTransformSize = new pc.Vec2( i1537[34], i1537[35] )
  i1536.editReferenceRect = !!i1537[36]
  var i1541 = i1537[37]
  var i1540 = []
  for(var i = 0; i < i1541.length; i += 1) {
    i1540.push( i1541[i + 0] );
  }
  i1536.separatorSlotNames = i1540
  var i1543 = i1537[38]
  var i1542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1543.length; i += 2) {
  request.r(i1543[i + 0], i1543[i + 1], 1, i1542, '')
  }
  i1536.separatorParts = i1542
  i1536.physicsPositionInheritanceFactor = new pc.Vec2( i1537[39], i1537[40] )
  i1536.physicsRotationInheritanceFactor = i1537[41]
  request.r(i1537[42], i1537[43], 0, i1536, 'physicsMovementRelativeTo')
  i1536.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1537[44], i1536.meshGenerator)
  i1536.updateTiming = i1537[45]
  i1536.unscaledTime = !!i1537[46]
  request.r(i1537[47], i1537[48], 0, i1536, 'm_Material')
  i1536.m_Maskable = !!i1537[49]
  i1536.m_Color = new pc.Color(i1537[50], i1537[51], i1537[52], i1537[53])
  i1536.m_RaycastTarget = !!i1537[54]
  i1536.m_RaycastPadding = new pc.Vec4( i1537[55], i1537[56], i1537[57], i1537[58] )
  return i1536
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1550 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1551 = data
  i1550.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1551[0], i1550.settings)
  return i1550
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1552 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1553 = data
  i1552.useClipping = !!i1553[0]
  i1552.zSpacing = i1553[1]
  i1552.tintBlack = !!i1553[2]
  i1552.canvasGroupCompatible = !!i1553[3]
  i1552.pmaVertexColors = !!i1553[4]
  i1552.addNormals = !!i1553[5]
  i1552.calculateTangents = !!i1553[6]
  i1552.immutableTriangles = !!i1553[7]
  return i1552
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1554 = root || request.c( 'UnityEngine.UI.Button' )
  var i1555 = data
  i1554.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1555[0], i1554.m_OnClick)
  i1554.m_Navigation = request.d('UnityEngine.UI.Navigation', i1555[1], i1554.m_Navigation)
  i1554.m_Transition = i1555[2]
  i1554.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1555[3], i1554.m_Colors)
  i1554.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1555[4], i1554.m_SpriteState)
  i1554.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1555[5], i1554.m_AnimationTriggers)
  i1554.m_Interactable = !!i1555[6]
  request.r(i1555[7], i1555[8], 0, i1554, 'm_TargetGraphic')
  return i1554
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1556 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1557 = data
  i1556.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1557[0], i1556.m_PersistentCalls)
  return i1556
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1558 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1559 = data
  i1558.targetIsSelf = !!i1559[0]
  request.r(i1559[1], i1559[2], 0, i1558, 'targetGO')
  i1558.tweenTargetIsTargetGO = !!i1559[3]
  i1558.delay = i1559[4]
  i1558.duration = i1559[5]
  i1558.easeType = i1559[6]
  i1558.easeCurve = new pc.AnimationCurve( { keys_flow: i1559[7] } )
  i1558.loopType = i1559[8]
  i1558.loops = i1559[9]
  i1558.id = i1559[10]
  i1558.isRelative = !!i1559[11]
  i1558.isFrom = !!i1559[12]
  i1558.isIndependentUpdate = !!i1559[13]
  i1558.autoKill = !!i1559[14]
  i1558.autoGenerate = !!i1559[15]
  i1558.isActive = !!i1559[16]
  i1558.isValid = !!i1559[17]
  request.r(i1559[18], i1559[19], 0, i1558, 'target')
  i1558.animationType = i1559[20]
  i1558.targetType = i1559[21]
  i1558.forcedTargetType = i1559[22]
  i1558.autoPlay = !!i1559[23]
  i1558.useTargetAsV3 = !!i1559[24]
  i1558.endValueFloat = i1559[25]
  i1558.endValueV3 = new pc.Vec3( i1559[26], i1559[27], i1559[28] )
  i1558.endValueV2 = new pc.Vec2( i1559[29], i1559[30] )
  i1558.endValueColor = new pc.Color(i1559[31], i1559[32], i1559[33], i1559[34])
  i1558.endValueString = i1559[35]
  i1558.endValueRect = UnityEngine.Rect.MinMaxRect(i1559[36], i1559[37], i1559[38], i1559[39])
  request.r(i1559[40], i1559[41], 0, i1558, 'endValueTransform')
  i1558.optionalBool0 = !!i1559[42]
  i1558.optionalBool1 = !!i1559[43]
  i1558.optionalFloat0 = i1559[44]
  i1558.optionalInt0 = i1559[45]
  i1558.optionalRotationMode = i1559[46]
  i1558.optionalScrambleMode = i1559[47]
  i1558.optionalShakeRandomnessMode = i1559[48]
  i1558.optionalString = i1559[49]
  i1558.updateType = i1559[50]
  i1558.isSpeedBased = !!i1559[51]
  i1558.hasOnStart = !!i1559[52]
  i1558.hasOnPlay = !!i1559[53]
  i1558.hasOnUpdate = !!i1559[54]
  i1558.hasOnStepComplete = !!i1559[55]
  i1558.hasOnComplete = !!i1559[56]
  i1558.hasOnTweenCreated = !!i1559[57]
  i1558.hasOnRewind = !!i1559[58]
  i1558.onStart = request.d('UnityEngine.Events.UnityEvent', i1559[59], i1558.onStart)
  i1558.onPlay = request.d('UnityEngine.Events.UnityEvent', i1559[60], i1558.onPlay)
  i1558.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1559[61], i1558.onUpdate)
  i1558.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1559[62], i1558.onStepComplete)
  i1558.onComplete = request.d('UnityEngine.Events.UnityEvent', i1559[63], i1558.onComplete)
  i1558.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1559[64], i1558.onTweenCreated)
  i1558.onRewind = request.d('UnityEngine.Events.UnityEvent', i1559[65], i1558.onRewind)
  return i1558
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1560 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1561 = data
  i1560.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1561[0], i1560.m_PersistentCalls)
  return i1560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1563 = data
  request.r(i1563[0], i1563[1], 0, i1562, 'clip')
  request.r(i1563[2], i1563[3], 0, i1562, 'outputAudioMixerGroup')
  i1562.playOnAwake = !!i1563[4]
  i1562.loop = !!i1563[5]
  i1562.time = i1563[6]
  i1562.volume = i1563[7]
  i1562.pitch = i1563[8]
  i1562.enabled = !!i1563[9]
  return i1562
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1564 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1565 = data
  request.r(i1565[0], i1565[1], 0, i1564, 'm_ObjectArgument')
  i1564.m_ObjectArgumentAssemblyTypeName = i1565[2]
  i1564.m_IntArgument = i1565[3]
  i1564.m_FloatArgument = i1565[4]
  i1564.m_StringArgument = i1565[5]
  i1564.m_BoolArgument = !!i1565[6]
  return i1564
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1566 = root || request.c( 'LayoutController' )
  var i1567 = data
  request.r(i1567[0], i1567[1], 0, i1566, 'CTA')
  i1566.hide = !!i1567[2]
  return i1566
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1568 = root || request.c( 'AudioController' )
  var i1569 = data
  request.r(i1569[0], i1569[1], 0, i1568, 'BGM')
  request.r(i1569[2], i1569[3], 0, i1568, 'musicSource')
  request.r(i1569[4], i1569[5], 0, i1568, 'SFXPool')
  return i1568
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1570 = root || request.c( 'LunaController' )
  var i1571 = data
  i1570.TimePlay = i1571[0]
  i1570.CountPlay = i1571[1]
  i1570.BGColor = new pc.Color(i1571[2], i1571[3], i1571[4], i1571[5])
  i1570.GameBGColor = new pc.Color(i1571[6], i1571[7], i1571[8], i1571[9])
  i1570.LevelTextColor = new pc.Color(i1571[10], i1571[11], i1571[12], i1571[13])
  i1570.TitleTextColor = new pc.Color(i1571[14], i1571[15], i1571[16], i1571[17])
  i1570.SubBGColor = new pc.Color(i1571[18], i1571[19], i1571[20], i1571[21])
  request.r(i1571[22], i1571[23], 0, i1570, 'time')
  request.r(i1571[24], i1571[25], 0, i1570, 'BGImage')
  request.r(i1571[26], i1571[27], 0, i1570, 'GameBGImage')
  request.r(i1571[28], i1571[29], 0, i1570, 'levelText')
  request.r(i1571[30], i1571[31], 0, i1570, 'titleText')
  request.r(i1571[32], i1571[33], 0, i1570, 'subBG')
  request.r(i1571[34], i1571[35], 0, i1570, 'endCard')
  var i1573 = i1571[36]
  var i1572 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1573.length; i += 2) {
  request.r(i1573[i + 0], i1573[i + 1], 1, i1572, '')
  }
  i1570.CTA = i1572
  i1570.count = i1571[37]
  return i1570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1577 = data
  i1576.ambientIntensity = i1577[0]
  i1576.reflectionIntensity = i1577[1]
  i1576.ambientMode = i1577[2]
  i1576.ambientLight = new pc.Color(i1577[3], i1577[4], i1577[5], i1577[6])
  i1576.ambientSkyColor = new pc.Color(i1577[7], i1577[8], i1577[9], i1577[10])
  i1576.ambientGroundColor = new pc.Color(i1577[11], i1577[12], i1577[13], i1577[14])
  i1576.ambientEquatorColor = new pc.Color(i1577[15], i1577[16], i1577[17], i1577[18])
  i1576.fogColor = new pc.Color(i1577[19], i1577[20], i1577[21], i1577[22])
  i1576.fogEndDistance = i1577[23]
  i1576.fogStartDistance = i1577[24]
  i1576.fogDensity = i1577[25]
  i1576.fog = !!i1577[26]
  request.r(i1577[27], i1577[28], 0, i1576, 'skybox')
  i1576.fogMode = i1577[29]
  var i1579 = i1577[30]
  var i1578 = []
  for(var i = 0; i < i1579.length; i += 1) {
    i1578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1579[i + 0]) );
  }
  i1576.lightmaps = i1578
  i1576.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1577[31], i1576.lightProbes)
  i1576.lightmapsMode = i1577[32]
  i1576.mixedBakeMode = i1577[33]
  i1576.environmentLightingMode = i1577[34]
  i1576.ambientProbe = new pc.SphericalHarmonicsL2(i1577[35])
  request.r(i1577[36], i1577[37], 0, i1576, 'customReflection')
  request.r(i1577[38], i1577[39], 0, i1576, 'defaultReflection')
  i1576.defaultReflectionMode = i1577[40]
  i1576.defaultReflectionResolution = i1577[41]
  i1576.sunLightObjectId = i1577[42]
  i1576.pixelLightCount = i1577[43]
  i1576.defaultReflectionHDR = !!i1577[44]
  i1576.hasLightDataAsset = !!i1577[45]
  i1576.hasManualGenerate = !!i1577[46]
  return i1576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1583 = data
  request.r(i1583[0], i1583[1], 0, i1582, 'lightmapColor')
  request.r(i1583[2], i1583[3], 0, i1582, 'lightmapDirection')
  request.r(i1583[4], i1583[5], 0, i1582, 'shadowMask')
  return i1582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1584 = root || new UnityEngine.LightProbes()
  var i1585 = data
  return i1584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1593 = data
  var i1595 = i1593[0]
  var i1594 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1595.length; i += 1) {
    i1594.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1595[i + 0]));
  }
  i1592.ShaderCompilationErrors = i1594
  i1592.name = i1593[1]
  i1592.guid = i1593[2]
  var i1597 = i1593[3]
  var i1596 = []
  for(var i = 0; i < i1597.length; i += 1) {
    i1596.push( i1597[i + 0] );
  }
  i1592.shaderDefinedKeywords = i1596
  var i1599 = i1593[4]
  var i1598 = []
  for(var i = 0; i < i1599.length; i += 1) {
    i1598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1599[i + 0]) );
  }
  i1592.passes = i1598
  var i1601 = i1593[5]
  var i1600 = []
  for(var i = 0; i < i1601.length; i += 1) {
    i1600.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1601[i + 0]) );
  }
  i1592.usePasses = i1600
  var i1603 = i1593[6]
  var i1602 = []
  for(var i = 0; i < i1603.length; i += 1) {
    i1602.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1603[i + 0]) );
  }
  i1592.defaultParameterValues = i1602
  request.r(i1593[7], i1593[8], 0, i1592, 'unityFallbackShader')
  i1592.readDepth = !!i1593[9]
  i1592.hasDepthOnlyPass = !!i1593[10]
  i1592.isCreatedByShaderGraph = !!i1593[11]
  i1592.disableBatching = !!i1593[12]
  i1592.compiled = !!i1593[13]
  return i1592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1607 = data
  i1606.shaderName = i1607[0]
  i1606.errorMessage = i1607[1]
  return i1606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1610 = root || new pc.UnityShaderPass()
  var i1611 = data
  i1610.id = i1611[0]
  i1610.subShaderIndex = i1611[1]
  i1610.name = i1611[2]
  i1610.passType = i1611[3]
  i1610.grabPassTextureName = i1611[4]
  i1610.usePass = !!i1611[5]
  i1610.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[6], i1610.zTest)
  i1610.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[7], i1610.zWrite)
  i1610.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[8], i1610.culling)
  i1610.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1611[9], i1610.blending)
  i1610.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1611[10], i1610.alphaBlending)
  i1610.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[11], i1610.colorWriteMask)
  i1610.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[12], i1610.offsetUnits)
  i1610.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[13], i1610.offsetFactor)
  i1610.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[14], i1610.stencilRef)
  i1610.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[15], i1610.stencilReadMask)
  i1610.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1611[16], i1610.stencilWriteMask)
  i1610.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1611[17], i1610.stencilOp)
  i1610.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1611[18], i1610.stencilOpFront)
  i1610.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1611[19], i1610.stencilOpBack)
  var i1613 = i1611[20]
  var i1612 = []
  for(var i = 0; i < i1613.length; i += 1) {
    i1612.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1613[i + 0]) );
  }
  i1610.tags = i1612
  var i1615 = i1611[21]
  var i1614 = []
  for(var i = 0; i < i1615.length; i += 1) {
    i1614.push( i1615[i + 0] );
  }
  i1610.passDefinedKeywords = i1614
  var i1617 = i1611[22]
  var i1616 = []
  for(var i = 0; i < i1617.length; i += 1) {
    i1616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1617[i + 0]) );
  }
  i1610.passDefinedKeywordGroups = i1616
  var i1619 = i1611[23]
  var i1618 = []
  for(var i = 0; i < i1619.length; i += 1) {
    i1618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1619[i + 0]) );
  }
  i1610.variants = i1618
  var i1621 = i1611[24]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1621[i + 0]) );
  }
  i1610.excludedVariants = i1620
  i1610.hasDepthReader = !!i1611[25]
  return i1610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1623 = data
  i1622.val = i1623[0]
  i1622.name = i1623[1]
  return i1622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1625 = data
  i1624.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1625[0], i1624.src)
  i1624.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1625[1], i1624.dst)
  i1624.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1625[2], i1624.op)
  return i1624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1627 = data
  i1626.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1627[0], i1626.pass)
  i1626.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1627[1], i1626.fail)
  i1626.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1627[2], i1626.zFail)
  i1626.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1627[3], i1626.comp)
  return i1626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1631 = data
  i1630.name = i1631[0]
  i1630.value = i1631[1]
  return i1630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1635 = data
  var i1637 = i1635[0]
  var i1636 = []
  for(var i = 0; i < i1637.length; i += 1) {
    i1636.push( i1637[i + 0] );
  }
  i1634.keywords = i1636
  i1634.hasDiscard = !!i1635[1]
  return i1634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1641 = data
  i1640.passId = i1641[0]
  i1640.subShaderIndex = i1641[1]
  var i1643 = i1641[2]
  var i1642 = []
  for(var i = 0; i < i1643.length; i += 1) {
    i1642.push( i1643[i + 0] );
  }
  i1640.keywords = i1642
  i1640.vertexProgram = i1641[3]
  i1640.fragmentProgram = i1641[4]
  i1640.exportedForWebGl2 = !!i1641[5]
  i1640.readDepth = !!i1641[6]
  return i1640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1647 = data
  request.r(i1647[0], i1647[1], 0, i1646, 'shader')
  i1646.pass = i1647[2]
  return i1646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1651 = data
  i1650.name = i1651[0]
  i1650.type = i1651[1]
  i1650.value = new pc.Vec4( i1651[2], i1651[3], i1651[4], i1651[5] )
  i1650.textureValue = i1651[6]
  i1650.shaderPropertyFlag = i1651[7]
  return i1650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1653 = data
  i1652.name = i1653[0]
  request.r(i1653[1], i1653[2], 0, i1652, 'texture')
  i1652.aabb = i1653[3]
  i1652.vertices = i1653[4]
  i1652.triangles = i1653[5]
  i1652.textureRect = UnityEngine.Rect.MinMaxRect(i1653[6], i1653[7], i1653[8], i1653[9])
  i1652.packedRect = UnityEngine.Rect.MinMaxRect(i1653[10], i1653[11], i1653[12], i1653[13])
  i1652.border = new pc.Vec4( i1653[14], i1653[15], i1653[16], i1653[17] )
  i1652.transparency = i1653[18]
  i1652.bounds = i1653[19]
  i1652.pixelsPerUnit = i1653[20]
  i1652.textureWidth = i1653[21]
  i1652.textureHeight = i1653[22]
  i1652.nativeSize = new pc.Vec2( i1653[23], i1653[24] )
  i1652.pivot = new pc.Vec2( i1653[25], i1653[26] )
  i1652.textureRectOffset = new pc.Vec2( i1653[27], i1653[28] )
  return i1652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1655 = data
  i1654.name = i1655[0]
  return i1654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1657 = data
  i1656.name = i1657[0]
  i1656.ascent = i1657[1]
  i1656.originalLineHeight = i1657[2]
  i1656.fontSize = i1657[3]
  var i1659 = i1657[4]
  var i1658 = []
  for(var i = 0; i < i1659.length; i += 1) {
    i1658.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1659[i + 0]) );
  }
  i1656.characterInfo = i1658
  request.r(i1657[5], i1657[6], 0, i1656, 'texture')
  i1656.originalFontSize = i1657[7]
  return i1656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1663 = data
  i1662.index = i1663[0]
  i1662.advance = i1663[1]
  i1662.bearing = i1663[2]
  i1662.glyphWidth = i1663[3]
  i1662.glyphHeight = i1663[4]
  i1662.minX = i1663[5]
  i1662.maxX = i1663[6]
  i1662.minY = i1663[7]
  i1662.maxY = i1663[8]
  i1662.uvBottomLeftX = i1663[9]
  i1662.uvBottomLeftY = i1663[10]
  i1662.uvBottomRightX = i1663[11]
  i1662.uvBottomRightY = i1663[12]
  i1662.uvTopLeftX = i1663[13]
  i1662.uvTopLeftY = i1663[14]
  i1662.uvTopRightX = i1663[15]
  i1662.uvTopRightY = i1663[16]
  return i1662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1665 = data
  i1664.name = i1665[0]
  i1664.bytes64 = i1665[1]
  i1664.data = i1665[2]
  return i1664
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1666 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1667 = data
  var i1669 = i1667[0]
  var i1668 = []
  for(var i = 0; i < i1669.length; i += 2) {
  request.r(i1669[i + 0], i1669[i + 1], 2, i1668, '')
  }
  i1666.atlasAssets = i1668
  i1666.scale = i1667[1]
  request.r(i1667[2], i1667[3], 0, i1666, 'skeletonJSON')
  i1666.isUpgradingBlendModeMaterials = !!i1667[4]
  i1666.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1667[5], i1666.blendModeMaterials)
  var i1671 = i1667[6]
  var i1670 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1671.length; i += 2) {
  request.r(i1671[i + 0], i1671[i + 1], 1, i1670, '')
  }
  i1666.skeletonDataModifiers = i1670
  var i1673 = i1667[7]
  var i1672 = []
  for(var i = 0; i < i1673.length; i += 1) {
    i1672.push( i1673[i + 0] );
  }
  i1666.fromAnimation = i1672
  var i1675 = i1667[8]
  var i1674 = []
  for(var i = 0; i < i1675.length; i += 1) {
    i1674.push( i1675[i + 0] );
  }
  i1666.toAnimation = i1674
  i1666.duration = i1667[9]
  i1666.defaultMix = i1667[10]
  request.r(i1667[11], i1667[12], 0, i1666, 'controller')
  return i1666
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1678 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1679 = data
  i1678.applyAdditiveMaterial = !!i1679[0]
  var i1681 = i1679[1]
  var i1680 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1681.length; i += 1) {
    i1680.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1681[i + 0]));
  }
  i1678.additiveMaterials = i1680
  var i1683 = i1679[2]
  var i1682 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1683[i + 0]));
  }
  i1678.multiplyMaterials = i1682
  var i1685 = i1679[3]
  var i1684 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1685.length; i += 1) {
    i1684.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1685[i + 0]));
  }
  i1678.screenMaterials = i1684
  i1678.requiresBlendModeMaterials = !!i1679[4]
  return i1678
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1688 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1689 = data
  i1688.pageName = i1689[0]
  request.r(i1689[1], i1689[2], 0, i1688, 'material')
  return i1688
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1692 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1693 = data
  request.r(i1693[0], i1693[1], 0, i1692, 'atlasFile')
  var i1695 = i1693[2]
  var i1694 = []
  for(var i = 0; i < i1695.length; i += 2) {
  request.r(i1695[i + 0], i1695[i + 1], 2, i1694, '')
  }
  i1692.materials = i1694
  i1692.textureLoadingMode = i1693[3]
  request.r(i1693[4], i1693[5], 0, i1692, 'onDemandTextureLoader')
  return i1692
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1698 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1699 = data
  i1698.useSafeMode = !!i1699[0]
  i1698.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1699[1], i1698.safeModeOptions)
  i1698.timeScale = i1699[2]
  i1698.unscaledTimeScale = i1699[3]
  i1698.useSmoothDeltaTime = !!i1699[4]
  i1698.maxSmoothUnscaledTime = i1699[5]
  i1698.rewindCallbackMode = i1699[6]
  i1698.showUnityEditorReport = !!i1699[7]
  i1698.logBehaviour = i1699[8]
  i1698.drawGizmos = !!i1699[9]
  i1698.defaultRecyclable = !!i1699[10]
  i1698.defaultAutoPlay = i1699[11]
  i1698.defaultUpdateType = i1699[12]
  i1698.defaultTimeScaleIndependent = !!i1699[13]
  i1698.defaultEaseType = i1699[14]
  i1698.defaultEaseOvershootOrAmplitude = i1699[15]
  i1698.defaultEasePeriod = i1699[16]
  i1698.defaultAutoKill = !!i1699[17]
  i1698.defaultLoopType = i1699[18]
  i1698.debugMode = !!i1699[19]
  i1698.debugStoreTargetId = !!i1699[20]
  i1698.showPreviewPanel = !!i1699[21]
  i1698.storeSettingsLocation = i1699[22]
  i1698.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1699[23], i1698.modules)
  i1698.createASMDEF = !!i1699[24]
  i1698.showPlayingTweens = !!i1699[25]
  i1698.showPausedTweens = !!i1699[26]
  return i1698
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1700 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1701 = data
  i1700.logBehaviour = i1701[0]
  i1700.nestedTweenFailureBehaviour = i1701[1]
  return i1700
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1702 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1703 = data
  i1702.showPanel = !!i1703[0]
  i1702.audioEnabled = !!i1703[1]
  i1702.physicsEnabled = !!i1703[2]
  i1702.physics2DEnabled = !!i1703[3]
  i1702.spriteEnabled = !!i1703[4]
  i1702.uiEnabled = !!i1703[5]
  i1702.textMeshProEnabled = !!i1703[6]
  i1702.tk2DEnabled = !!i1703[7]
  i1702.deAudioEnabled = !!i1703[8]
  i1702.deUnityExtendedEnabled = !!i1703[9]
  i1702.epoOutlineEnabled = !!i1703[10]
  return i1702
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1705 = data
  var i1707 = i1705[0]
  var i1706 = []
  for(var i = 0; i < i1707.length; i += 1) {
    i1706.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1707[i + 0]) );
  }
  i1704.files = i1706
  i1704.componentToPrefabIds = i1705[1]
  return i1704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1711 = data
  i1710.path = i1711[0]
  request.r(i1711[1], i1711[2], 0, i1710, 'unityObject')
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1713 = data
  var i1715 = i1713[0]
  var i1714 = []
  for(var i = 0; i < i1715.length; i += 1) {
    i1714.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1715[i + 0]) );
  }
  i1712.scriptsExecutionOrder = i1714
  var i1717 = i1713[1]
  var i1716 = []
  for(var i = 0; i < i1717.length; i += 1) {
    i1716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1717[i + 0]) );
  }
  i1712.sortingLayers = i1716
  var i1719 = i1713[2]
  var i1718 = []
  for(var i = 0; i < i1719.length; i += 1) {
    i1718.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1719[i + 0]) );
  }
  i1712.cullingLayers = i1718
  i1712.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1713[3], i1712.timeSettings)
  i1712.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1713[4], i1712.physicsSettings)
  i1712.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1713[5], i1712.physics2DSettings)
  i1712.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1713[6], i1712.qualitySettings)
  i1712.enableRealtimeShadows = !!i1713[7]
  i1712.enableAutoInstancing = !!i1713[8]
  i1712.enableStaticBatching = !!i1713[9]
  i1712.enableDynamicBatching = !!i1713[10]
  i1712.usePreservativeDynamicBatching = !!i1713[11]
  i1712.lightmapEncodingQuality = i1713[12]
  i1712.desiredColorSpace = i1713[13]
  var i1721 = i1713[14]
  var i1720 = []
  for(var i = 0; i < i1721.length; i += 1) {
    i1720.push( i1721[i + 0] );
  }
  i1712.allTags = i1720
  return i1712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1725 = data
  i1724.name = i1725[0]
  i1724.value = i1725[1]
  return i1724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1729 = data
  i1728.id = i1729[0]
  i1728.name = i1729[1]
  i1728.value = i1729[2]
  return i1728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1733 = data
  i1732.id = i1733[0]
  i1732.name = i1733[1]
  return i1732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1735 = data
  i1734.fixedDeltaTime = i1735[0]
  i1734.maximumDeltaTime = i1735[1]
  i1734.timeScale = i1735[2]
  i1734.maximumParticleTimestep = i1735[3]
  return i1734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1736 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1737 = data
  i1736.gravity = new pc.Vec3( i1737[0], i1737[1], i1737[2] )
  i1736.defaultSolverIterations = i1737[3]
  i1736.bounceThreshold = i1737[4]
  i1736.autoSyncTransforms = !!i1737[5]
  i1736.autoSimulation = !!i1737[6]
  var i1739 = i1737[7]
  var i1738 = []
  for(var i = 0; i < i1739.length; i += 1) {
    i1738.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1739[i + 0]) );
  }
  i1736.collisionMatrix = i1738
  return i1736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1743 = data
  i1742.enabled = !!i1743[0]
  i1742.layerId = i1743[1]
  i1742.otherLayerId = i1743[2]
  return i1742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1745 = data
  request.r(i1745[0], i1745[1], 0, i1744, 'material')
  i1744.gravity = new pc.Vec2( i1745[2], i1745[3] )
  i1744.positionIterations = i1745[4]
  i1744.velocityIterations = i1745[5]
  i1744.velocityThreshold = i1745[6]
  i1744.maxLinearCorrection = i1745[7]
  i1744.maxAngularCorrection = i1745[8]
  i1744.maxTranslationSpeed = i1745[9]
  i1744.maxRotationSpeed = i1745[10]
  i1744.baumgarteScale = i1745[11]
  i1744.baumgarteTOIScale = i1745[12]
  i1744.timeToSleep = i1745[13]
  i1744.linearSleepTolerance = i1745[14]
  i1744.angularSleepTolerance = i1745[15]
  i1744.defaultContactOffset = i1745[16]
  i1744.autoSimulation = !!i1745[17]
  i1744.queriesHitTriggers = !!i1745[18]
  i1744.queriesStartInColliders = !!i1745[19]
  i1744.callbacksOnDisable = !!i1745[20]
  i1744.reuseCollisionCallbacks = !!i1745[21]
  i1744.autoSyncTransforms = !!i1745[22]
  var i1747 = i1745[23]
  var i1746 = []
  for(var i = 0; i < i1747.length; i += 1) {
    i1746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1747[i + 0]) );
  }
  i1744.collisionMatrix = i1746
  return i1744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1751 = data
  i1750.enabled = !!i1751[0]
  i1750.layerId = i1751[1]
  i1750.otherLayerId = i1751[2]
  return i1750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1753 = data
  var i1755 = i1753[0]
  var i1754 = []
  for(var i = 0; i < i1755.length; i += 1) {
    i1754.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1755[i + 0]) );
  }
  i1752.qualityLevels = i1754
  var i1757 = i1753[1]
  var i1756 = []
  for(var i = 0; i < i1757.length; i += 1) {
    i1756.push( i1757[i + 0] );
  }
  i1752.names = i1756
  i1752.shadows = i1753[2]
  i1752.anisotropicFiltering = i1753[3]
  i1752.antiAliasing = i1753[4]
  i1752.lodBias = i1753[5]
  i1752.shadowCascades = i1753[6]
  i1752.shadowDistance = i1753[7]
  i1752.shadowmaskMode = i1753[8]
  i1752.shadowProjection = i1753[9]
  i1752.shadowResolution = i1753[10]
  i1752.softParticles = !!i1753[11]
  i1752.softVegetation = !!i1753[12]
  i1752.activeColorSpace = i1753[13]
  i1752.desiredColorSpace = i1753[14]
  i1752.masterTextureLimit = i1753[15]
  i1752.maxQueuedFrames = i1753[16]
  i1752.particleRaycastBudget = i1753[17]
  i1752.pixelLightCount = i1753[18]
  i1752.realtimeReflectionProbes = !!i1753[19]
  i1752.shadowCascade2Split = i1753[20]
  i1752.shadowCascade4Split = new pc.Vec3( i1753[21], i1753[22], i1753[23] )
  i1752.streamingMipmapsActive = !!i1753[24]
  i1752.vSyncCount = i1753[25]
  i1752.asyncUploadBufferSize = i1753[26]
  i1752.asyncUploadTimeSlice = i1753[27]
  i1752.billboardsFaceCameraPosition = !!i1753[28]
  i1752.shadowNearPlaneOffset = i1753[29]
  i1752.streamingMipmapsMemoryBudget = i1753[30]
  i1752.maximumLODLevel = i1753[31]
  i1752.streamingMipmapsAddAllCameras = !!i1753[32]
  i1752.streamingMipmapsMaxLevelReduction = i1753[33]
  i1752.streamingMipmapsRenderersPerFrame = i1753[34]
  i1752.resolutionScalingFixedDPIFactor = i1753[35]
  i1752.streamingMipmapsMaxFileIORequests = i1753[36]
  i1752.currentQualityLevel = i1753[37]
  return i1752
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

Deserializers.buildID = "4a46c63b-a302-48a6-9fe4-73cb799ac7ab";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

