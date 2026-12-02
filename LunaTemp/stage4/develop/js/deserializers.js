var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1326 = root || request.c( 'UnityEngine.JointSpring' )
  var i1327 = data
  i1326.spring = i1327[0]
  i1326.damper = i1327[1]
  i1326.targetPosition = i1327[2]
  return i1326
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1328 = root || request.c( 'UnityEngine.JointMotor' )
  var i1329 = data
  i1328.m_TargetVelocity = i1329[0]
  i1328.m_Force = i1329[1]
  i1328.m_FreeSpin = i1329[2]
  return i1328
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1330 = root || request.c( 'UnityEngine.JointLimits' )
  var i1331 = data
  i1330.m_Min = i1331[0]
  i1330.m_Max = i1331[1]
  i1330.m_Bounciness = i1331[2]
  i1330.m_BounceMinVelocity = i1331[3]
  i1330.m_ContactDistance = i1331[4]
  i1330.minBounce = i1331[5]
  i1330.maxBounce = i1331[6]
  return i1330
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1332 = root || request.c( 'UnityEngine.JointDrive' )
  var i1333 = data
  i1332.m_PositionSpring = i1333[0]
  i1332.m_PositionDamper = i1333[1]
  i1332.m_MaximumForce = i1333[2]
  i1332.m_UseAcceleration = i1333[3]
  return i1332
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1334 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1335 = data
  i1334.m_Spring = i1335[0]
  i1334.m_Damper = i1335[1]
  return i1334
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1336 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1337 = data
  i1336.m_Limit = i1337[0]
  i1336.m_Bounciness = i1337[1]
  i1336.m_ContactDistance = i1337[2]
  return i1336
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1338 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1339 = data
  i1338.m_ExtremumSlip = i1339[0]
  i1338.m_ExtremumValue = i1339[1]
  i1338.m_AsymptoteSlip = i1339[2]
  i1338.m_AsymptoteValue = i1339[3]
  i1338.m_Stiffness = i1339[4]
  return i1338
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1340 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1341 = data
  i1340.m_LowerAngle = i1341[0]
  i1340.m_UpperAngle = i1341[1]
  return i1340
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1342 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1343 = data
  i1342.m_MotorSpeed = i1343[0]
  i1342.m_MaximumMotorTorque = i1343[1]
  return i1342
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1344 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1345 = data
  i1344.m_DampingRatio = i1345[0]
  i1344.m_Frequency = i1345[1]
  i1344.m_Angle = i1345[2]
  return i1344
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1346 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1347 = data
  i1346.m_LowerTranslation = i1347[0]
  i1346.m_UpperTranslation = i1347[1]
  return i1346
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1348 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1349 = data
  i1348.name = i1349[0]
  i1348.width = i1349[1]
  i1348.height = i1349[2]
  i1348.mipmapCount = i1349[3]
  i1348.anisoLevel = i1349[4]
  i1348.filterMode = i1349[5]
  i1348.hdr = !!i1349[6]
  i1348.format = i1349[7]
  i1348.wrapMode = i1349[8]
  i1348.alphaIsTransparency = !!i1349[9]
  i1348.alphaSource = i1349[10]
  i1348.graphicsFormat = i1349[11]
  i1348.sRGBTexture = !!i1349[12]
  i1348.desiredColorSpace = i1349[13]
  i1348.wrapU = i1349[14]
  i1348.wrapV = i1349[15]
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1350 = root || new pc.UnityMaterial()
  var i1351 = data
  i1350.name = i1351[0]
  request.r(i1351[1], i1351[2], 0, i1350, 'shader')
  i1350.renderQueue = i1351[3]
  i1350.enableInstancing = !!i1351[4]
  var i1353 = i1351[5]
  var i1352 = []
  for(var i = 0; i < i1353.length; i += 1) {
    i1352.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1353[i + 0]) );
  }
  i1350.floatParameters = i1352
  var i1355 = i1351[6]
  var i1354 = []
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1355[i + 0]) );
  }
  i1350.colorParameters = i1354
  var i1357 = i1351[7]
  var i1356 = []
  for(var i = 0; i < i1357.length; i += 1) {
    i1356.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1357[i + 0]) );
  }
  i1350.vectorParameters = i1356
  var i1359 = i1351[8]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1359[i + 0]) );
  }
  i1350.textureParameters = i1358
  var i1361 = i1351[9]
  var i1360 = []
  for(var i = 0; i < i1361.length; i += 1) {
    i1360.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1361[i + 0]) );
  }
  i1350.materialFlags = i1360
  return i1350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1365 = data
  i1364.name = i1365[0]
  i1364.value = i1365[1]
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1369 = data
  i1368.name = i1369[0]
  i1368.value = new pc.Color(i1369[1], i1369[2], i1369[3], i1369[4])
  return i1368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1373 = data
  i1372.name = i1373[0]
  i1372.value = new pc.Vec4( i1373[1], i1373[2], i1373[3], i1373[4] )
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1377 = data
  i1376.name = i1377[0]
  request.r(i1377[1], i1377[2], 0, i1376, 'value')
  return i1376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1381 = data
  i1380.name = i1381[0]
  i1380.enabled = !!i1381[1]
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1383 = data
  i1382.name = i1383[0]
  i1382.index = i1383[1]
  i1382.startup = !!i1383[2]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1385 = data
  i1384.aspect = i1385[0]
  i1384.orthographic = !!i1385[1]
  i1384.orthographicSize = i1385[2]
  i1384.backgroundColor = new pc.Color(i1385[3], i1385[4], i1385[5], i1385[6])
  i1384.nearClipPlane = i1385[7]
  i1384.farClipPlane = i1385[8]
  i1384.fieldOfView = i1385[9]
  i1384.depth = i1385[10]
  i1384.clearFlags = i1385[11]
  i1384.cullingMask = i1385[12]
  i1384.rect = i1385[13]
  request.r(i1385[14], i1385[15], 0, i1384, 'targetTexture')
  i1384.usePhysicalProperties = !!i1385[16]
  i1384.focalLength = i1385[17]
  i1384.sensorSize = new pc.Vec2( i1385[18], i1385[19] )
  i1384.lensShift = new pc.Vec2( i1385[20], i1385[21] )
  i1384.gateFit = i1385[22]
  i1384.commandBufferCount = i1385[23]
  i1384.cameraType = i1385[24]
  i1384.enabled = !!i1385[25]
  return i1384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1387 = data
  i1386.name = i1387[0]
  i1386.tagId = i1387[1]
  i1386.enabled = !!i1387[2]
  i1386.isStatic = !!i1387[3]
  i1386.layer = i1387[4]
  return i1386
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1388 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1389 = data
  request.r(i1389[0], i1389[1], 0, i1388, 'm_FirstSelected')
  i1388.m_sendNavigationEvents = !!i1389[2]
  i1388.m_DragThreshold = i1389[3]
  return i1388
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1390 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1391 = data
  i1390.m_HorizontalAxis = i1391[0]
  i1390.m_VerticalAxis = i1391[1]
  i1390.m_SubmitButton = i1391[2]
  i1390.m_CancelButton = i1391[3]
  i1390.m_InputActionsPerSecond = i1391[4]
  i1390.m_RepeatDelay = i1391[5]
  i1390.m_ForceModuleActive = !!i1391[6]
  i1390.m_SendPointerHoverToParent = !!i1391[7]
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1393 = data
  i1392.pivot = new pc.Vec2( i1393[0], i1393[1] )
  i1392.anchorMin = new pc.Vec2( i1393[2], i1393[3] )
  i1392.anchorMax = new pc.Vec2( i1393[4], i1393[5] )
  i1392.sizeDelta = new pc.Vec2( i1393[6], i1393[7] )
  i1392.anchoredPosition3D = new pc.Vec3( i1393[8], i1393[9], i1393[10] )
  i1392.rotation = new pc.Quat(i1393[11], i1393[12], i1393[13], i1393[14])
  i1392.scale = new pc.Vec3( i1393[15], i1393[16], i1393[17] )
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1395 = data
  i1394.planeDistance = i1395[0]
  i1394.referencePixelsPerUnit = i1395[1]
  i1394.isFallbackOverlay = !!i1395[2]
  i1394.renderMode = i1395[3]
  i1394.renderOrder = i1395[4]
  i1394.sortingLayerName = i1395[5]
  i1394.sortingOrder = i1395[6]
  i1394.scaleFactor = i1395[7]
  request.r(i1395[8], i1395[9], 0, i1394, 'worldCamera')
  i1394.overrideSorting = !!i1395[10]
  i1394.pixelPerfect = !!i1395[11]
  i1394.targetDisplay = i1395[12]
  i1394.overridePixelPerfect = !!i1395[13]
  i1394.enabled = !!i1395[14]
  return i1394
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1396 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1397 = data
  i1396.m_UiScaleMode = i1397[0]
  i1396.m_ReferencePixelsPerUnit = i1397[1]
  i1396.m_ScaleFactor = i1397[2]
  i1396.m_ReferenceResolution = new pc.Vec2( i1397[3], i1397[4] )
  i1396.m_ScreenMatchMode = i1397[5]
  i1396.m_MatchWidthOrHeight = i1397[6]
  i1396.m_PhysicalUnit = i1397[7]
  i1396.m_FallbackScreenDPI = i1397[8]
  i1396.m_DefaultSpriteDPI = i1397[9]
  i1396.m_DynamicPixelsPerUnit = i1397[10]
  i1396.m_PresetInfoIsWorld = !!i1397[11]
  return i1396
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1398 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1399 = data
  i1398.m_IgnoreReversedGraphics = !!i1399[0]
  i1398.m_BlockingObjects = i1399[1]
  i1398.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1399[2] )
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1401 = data
  i1400.cullTransparentMesh = !!i1401[0]
  return i1400
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1402 = root || request.c( 'UnityEngine.UI.Image' )
  var i1403 = data
  request.r(i1403[0], i1403[1], 0, i1402, 'm_Sprite')
  i1402.m_Type = i1403[2]
  i1402.m_PreserveAspect = !!i1403[3]
  i1402.m_FillCenter = !!i1403[4]
  i1402.m_FillMethod = i1403[5]
  i1402.m_FillAmount = i1403[6]
  i1402.m_FillClockwise = !!i1403[7]
  i1402.m_FillOrigin = i1403[8]
  i1402.m_UseSpriteMesh = !!i1403[9]
  i1402.m_PixelsPerUnitMultiplier = i1403[10]
  request.r(i1403[11], i1403[12], 0, i1402, 'm_Material')
  i1402.m_Maskable = !!i1403[13]
  i1402.m_Color = new pc.Color(i1403[14], i1403[15], i1403[16], i1403[17])
  i1402.m_RaycastTarget = !!i1403[18]
  i1402.m_RaycastPadding = new pc.Vec4( i1403[19], i1403[20], i1403[21], i1403[22] )
  return i1402
}

Deserializers["UnityEngine.UI.Text"] = function (request, data, root) {
  var i1404 = root || request.c( 'UnityEngine.UI.Text' )
  var i1405 = data
  i1404.m_FontData = request.d('UnityEngine.UI.FontData', i1405[0], i1404.m_FontData)
  i1404.m_Text = i1405[1]
  request.r(i1405[2], i1405[3], 0, i1404, 'm_Material')
  i1404.m_Maskable = !!i1405[4]
  i1404.m_Color = new pc.Color(i1405[5], i1405[6], i1405[7], i1405[8])
  i1404.m_RaycastTarget = !!i1405[9]
  i1404.m_RaycastPadding = new pc.Vec4( i1405[10], i1405[11], i1405[12], i1405[13] )
  return i1404
}

Deserializers["UnityEngine.UI.FontData"] = function (request, data, root) {
  var i1406 = root || request.c( 'UnityEngine.UI.FontData' )
  var i1407 = data
  request.r(i1407[0], i1407[1], 0, i1406, 'm_Font')
  i1406.m_FontSize = i1407[2]
  i1406.m_FontStyle = i1407[3]
  i1406.m_BestFit = !!i1407[4]
  i1406.m_MinSize = i1407[5]
  i1406.m_MaxSize = i1407[6]
  i1406.m_Alignment = i1407[7]
  i1406.m_AlignByGeometry = !!i1407[8]
  i1406.m_RichText = !!i1407[9]
  i1406.m_HorizontalOverflow = i1407[10]
  i1406.m_VerticalOverflow = i1407[11]
  i1406.m_LineSpacing = i1407[12]
  return i1406
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1408 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1409 = data
  request.r(i1409[0], i1409[1], 0, i1408, 'm_FillRect')
  request.r(i1409[2], i1409[3], 0, i1408, 'm_HandleRect')
  i1408.m_Direction = i1409[4]
  i1408.m_MinValue = i1409[5]
  i1408.m_MaxValue = i1409[6]
  i1408.m_WholeNumbers = !!i1409[7]
  i1408.m_Value = i1409[8]
  i1408.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1409[9], i1408.m_OnValueChanged)
  i1408.m_Navigation = request.d('UnityEngine.UI.Navigation', i1409[10], i1408.m_Navigation)
  i1408.m_Transition = i1409[11]
  i1408.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1409[12], i1408.m_Colors)
  i1408.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1409[13], i1408.m_SpriteState)
  i1408.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1409[14], i1408.m_AnimationTriggers)
  i1408.m_Interactable = !!i1409[15]
  request.r(i1409[16], i1409[17], 0, i1408, 'm_TargetGraphic')
  return i1408
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1410 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1411 = data
  i1410.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1411[0], i1410.m_PersistentCalls)
  return i1410
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1412 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1413 = data
  var i1415 = i1413[0]
  var i1414 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.add(request.d('UnityEngine.Events.PersistentCall', i1415[i + 0]));
  }
  i1412.m_Calls = i1414
  return i1412
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1418 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1419 = data
  request.r(i1419[0], i1419[1], 0, i1418, 'm_Target')
  i1418.m_TargetAssemblyTypeName = i1419[2]
  i1418.m_MethodName = i1419[3]
  i1418.m_Mode = i1419[4]
  i1418.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1419[5], i1418.m_Arguments)
  i1418.m_CallState = i1419[6]
  return i1418
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1420 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1421 = data
  i1420.m_Mode = i1421[0]
  i1420.m_WrapAround = !!i1421[1]
  request.r(i1421[2], i1421[3], 0, i1420, 'm_SelectOnUp')
  request.r(i1421[4], i1421[5], 0, i1420, 'm_SelectOnDown')
  request.r(i1421[6], i1421[7], 0, i1420, 'm_SelectOnLeft')
  request.r(i1421[8], i1421[9], 0, i1420, 'm_SelectOnRight')
  return i1420
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1422 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1423 = data
  i1422.m_NormalColor = new pc.Color(i1423[0], i1423[1], i1423[2], i1423[3])
  i1422.m_HighlightedColor = new pc.Color(i1423[4], i1423[5], i1423[6], i1423[7])
  i1422.m_PressedColor = new pc.Color(i1423[8], i1423[9], i1423[10], i1423[11])
  i1422.m_SelectedColor = new pc.Color(i1423[12], i1423[13], i1423[14], i1423[15])
  i1422.m_DisabledColor = new pc.Color(i1423[16], i1423[17], i1423[18], i1423[19])
  i1422.m_ColorMultiplier = i1423[20]
  i1422.m_FadeDuration = i1423[21]
  return i1422
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1424 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1425 = data
  request.r(i1425[0], i1425[1], 0, i1424, 'm_HighlightedSprite')
  request.r(i1425[2], i1425[3], 0, i1424, 'm_PressedSprite')
  request.r(i1425[4], i1425[5], 0, i1424, 'm_SelectedSprite')
  request.r(i1425[6], i1425[7], 0, i1424, 'm_DisabledSprite')
  return i1424
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1426 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1427 = data
  i1426.m_NormalTrigger = i1427[0]
  i1426.m_HighlightedTrigger = i1427[1]
  i1426.m_PressedTrigger = i1427[2]
  i1426.m_SelectedTrigger = i1427[3]
  i1426.m_DisabledTrigger = i1427[4]
  return i1426
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1428 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1429 = data
  i1428.m_ShowMaskGraphic = !!i1429[0]
  return i1428
}

Deserializers["Spine.Unity.SkeletonGraphic"] = function (request, data, root) {
  var i1430 = root || request.c( 'Spine.Unity.SkeletonGraphic' )
  var i1431 = data
  request.r(i1431[0], i1431[1], 0, i1430, 'skeletonDataAsset')
  request.r(i1431[2], i1431[3], 0, i1430, 'additiveMaterial')
  request.r(i1431[4], i1431[5], 0, i1430, 'multiplyMaterial')
  request.r(i1431[6], i1431[7], 0, i1430, 'screenMaterial')
  i1430.initialSkinName = i1431[8]
  i1430.initialFlipX = !!i1431[9]
  i1430.initialFlipY = !!i1431[10]
  i1430.startingAnimation = i1431[11]
  i1430.startingLoop = !!i1431[12]
  i1430.timeScale = i1431[13]
  i1430.freeze = !!i1431[14]
  i1430.layoutScaleMode = i1431[15]
  i1430.updateWhenInvisible = i1431[16]
  i1430.allowMultipleCanvasRenderers = !!i1431[17]
  var i1433 = i1431[18]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.CanvasRenderer')))
  for(var i = 0; i < i1433.length; i += 2) {
  request.r(i1433[i + 0], i1433[i + 1], 1, i1432, '')
  }
  i1430.canvasRenderers = i1432
  i1430.enableSeparatorSlots = !!i1431[19]
  i1430.updateSeparatorPartLocation = !!i1431[20]
  i1430.updateSeparatorPartScale = !!i1431[21]
  i1430.disableMeshAssignmentOnOverride = !!i1431[22]
  i1430.referenceSize = new pc.Vec2( i1431[23], i1431[24] )
  i1430.referenceScale = i1431[25]
  i1430.rectTransformSize = new pc.Vec2( i1431[26], i1431[27] )
  i1430.editReferenceRect = !!i1431[28]
  var i1435 = i1431[29]
  var i1434 = []
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.push( i1435[i + 0] );
  }
  i1430.separatorSlotNames = i1434
  var i1437 = i1431[30]
  var i1436 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i1437.length; i += 2) {
  request.r(i1437[i + 0], i1437[i + 1], 1, i1436, '')
  }
  i1430.separatorParts = i1436
  i1430.meshGenerator = request.d('Spine.Unity.MeshGenerator', i1431[31], i1430.meshGenerator)
  i1430.updateTiming = i1431[32]
  i1430.unscaledTime = !!i1431[33]
  request.r(i1431[34], i1431[35], 0, i1430, 'm_Material')
  i1430.m_Maskable = !!i1431[36]
  i1430.m_Color = new pc.Color(i1431[37], i1431[38], i1431[39], i1431[40])
  i1430.m_RaycastTarget = !!i1431[41]
  i1430.m_RaycastPadding = new pc.Vec4( i1431[42], i1431[43], i1431[44], i1431[45] )
  return i1430
}

Deserializers["Spine.Unity.MeshGenerator"] = function (request, data, root) {
  var i1444 = root || request.c( 'Spine.Unity.MeshGenerator' )
  var i1445 = data
  i1444.settings = request.d('Spine.Unity.MeshGenerator+Settings', i1445[0], i1444.settings)
  return i1444
}

Deserializers["Spine.Unity.MeshGenerator+Settings"] = function (request, data, root) {
  var i1446 = root || request.c( 'Spine.Unity.MeshGenerator+Settings' )
  var i1447 = data
  i1446.useClipping = !!i1447[0]
  i1446.zSpacing = i1447[1]
  i1446.pmaVertexColors = !!i1447[2]
  i1446.tintBlack = !!i1447[3]
  i1446.canvasGroupTintBlack = !!i1447[4]
  i1446.calculateTangents = !!i1447[5]
  i1446.addNormals = !!i1447[6]
  i1446.immutableTriangles = !!i1447[7]
  return i1446
}

Deserializers["Level114Item"] = function (request, data, root) {
  var i1448 = root || request.c( 'Level114Item' )
  var i1449 = data
  request.r(i1449[0], i1449[1], 0, i1448, 'level')
  i1448.item = i1449[2]
  request.r(i1449[3], i1449[4], 0, i1448, 'area')
  request.r(i1449[5], i1449[6], 0, i1448, 'parentArea')
  request.r(i1449[7], i1449[8], 0, i1448, 'dragLayer')
  request.r(i1449[9], i1449[10], 0, i1448, 'glassesIcon')
  return i1448
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1451 = data
  i1450.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1451[0], i1450.main)
  i1450.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1451[1], i1450.colorBySpeed)
  i1450.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1451[2], i1450.colorOverLifetime)
  i1450.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1451[3], i1450.emission)
  i1450.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1451[4], i1450.rotationBySpeed)
  i1450.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1451[5], i1450.rotationOverLifetime)
  i1450.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1451[6], i1450.shape)
  i1450.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1451[7], i1450.sizeBySpeed)
  i1450.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1451[8], i1450.sizeOverLifetime)
  i1450.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1451[9], i1450.textureSheetAnimation)
  i1450.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1451[10], i1450.velocityOverLifetime)
  i1450.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1451[11], i1450.noise)
  i1450.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1451[12], i1450.inheritVelocity)
  i1450.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1451[13], i1450.forceOverLifetime)
  i1450.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1451[14], i1450.limitVelocityOverLifetime)
  i1450.useAutoRandomSeed = !!i1451[15]
  i1450.randomSeed = i1451[16]
  return i1450
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1452 = root || new pc.ParticleSystemMain()
  var i1453 = data
  i1452.duration = i1453[0]
  i1452.loop = !!i1453[1]
  i1452.prewarm = !!i1453[2]
  i1452.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[3], i1452.startDelay)
  i1452.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[4], i1452.startLifetime)
  i1452.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[5], i1452.startSpeed)
  i1452.startSize3D = !!i1453[6]
  i1452.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[7], i1452.startSizeX)
  i1452.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[8], i1452.startSizeY)
  i1452.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[9], i1452.startSizeZ)
  i1452.startRotation3D = !!i1453[10]
  i1452.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[11], i1452.startRotationX)
  i1452.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[12], i1452.startRotationY)
  i1452.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[13], i1452.startRotationZ)
  i1452.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1453[14], i1452.startColor)
  i1452.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1453[15], i1452.gravityModifier)
  i1452.simulationSpace = i1453[16]
  request.r(i1453[17], i1453[18], 0, i1452, 'customSimulationSpace')
  i1452.simulationSpeed = i1453[19]
  i1452.useUnscaledTime = !!i1453[20]
  i1452.scalingMode = i1453[21]
  i1452.playOnAwake = !!i1453[22]
  i1452.maxParticles = i1453[23]
  i1452.emitterVelocityMode = i1453[24]
  i1452.stopAction = i1453[25]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1454 = root || new pc.MinMaxCurve()
  var i1455 = data
  i1454.mode = i1455[0]
  i1454.curveMin = new pc.AnimationCurve( { keys_flow: i1455[1] } )
  i1454.curveMax = new pc.AnimationCurve( { keys_flow: i1455[2] } )
  i1454.curveMultiplier = i1455[3]
  i1454.constantMin = i1455[4]
  i1454.constantMax = i1455[5]
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1456 = root || new pc.MinMaxGradient()
  var i1457 = data
  i1456.mode = i1457[0]
  i1456.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1457[1], i1456.gradientMin)
  i1456.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1457[2], i1456.gradientMax)
  i1456.colorMin = new pc.Color(i1457[3], i1457[4], i1457[5], i1457[6])
  i1456.colorMax = new pc.Color(i1457[7], i1457[8], i1457[9], i1457[10])
  return i1456
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1459 = data
  i1458.mode = i1459[0]
  var i1461 = i1459[1]
  var i1460 = []
  for(var i = 0; i < i1461.length; i += 1) {
    i1460.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1461[i + 0]) );
  }
  i1458.colorKeys = i1460
  var i1463 = i1459[2]
  var i1462 = []
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1463[i + 0]) );
  }
  i1458.alphaKeys = i1462
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1464 = root || new pc.ParticleSystemColorBySpeed()
  var i1465 = data
  i1464.enabled = !!i1465[0]
  i1464.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1465[1], i1464.color)
  i1464.range = new pc.Vec2( i1465[2], i1465[3] )
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1469 = data
  i1468.color = new pc.Color(i1469[0], i1469[1], i1469[2], i1469[3])
  i1468.time = i1469[4]
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1473 = data
  i1472.alpha = i1473[0]
  i1472.time = i1473[1]
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1474 = root || new pc.ParticleSystemColorOverLifetime()
  var i1475 = data
  i1474.enabled = !!i1475[0]
  i1474.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1475[1], i1474.color)
  return i1474
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1476 = root || new pc.ParticleSystemEmitter()
  var i1477 = data
  i1476.enabled = !!i1477[0]
  i1476.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1477[1], i1476.rateOverTime)
  i1476.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1477[2], i1476.rateOverDistance)
  var i1479 = i1477[3]
  var i1478 = []
  for(var i = 0; i < i1479.length; i += 1) {
    i1478.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1479[i + 0]) );
  }
  i1476.bursts = i1478
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1482 = root || new pc.ParticleSystemBurst()
  var i1483 = data
  i1482.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1483[0], i1482.count)
  i1482.cycleCount = i1483[1]
  i1482.minCount = i1483[2]
  i1482.maxCount = i1483[3]
  i1482.repeatInterval = i1483[4]
  i1482.time = i1483[5]
  return i1482
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1484 = root || new pc.ParticleSystemRotationBySpeed()
  var i1485 = data
  i1484.enabled = !!i1485[0]
  i1484.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1485[1], i1484.x)
  i1484.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1485[2], i1484.y)
  i1484.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1485[3], i1484.z)
  i1484.separateAxes = !!i1485[4]
  i1484.range = new pc.Vec2( i1485[5], i1485[6] )
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1486 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1487 = data
  i1486.enabled = !!i1487[0]
  i1486.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1487[1], i1486.x)
  i1486.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1487[2], i1486.y)
  i1486.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1487[3], i1486.z)
  i1486.separateAxes = !!i1487[4]
  return i1486
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1488 = root || new pc.ParticleSystemShape()
  var i1489 = data
  i1488.enabled = !!i1489[0]
  i1488.shapeType = i1489[1]
  i1488.randomDirectionAmount = i1489[2]
  i1488.sphericalDirectionAmount = i1489[3]
  i1488.randomPositionAmount = i1489[4]
  i1488.alignToDirection = !!i1489[5]
  i1488.radius = i1489[6]
  i1488.radiusMode = i1489[7]
  i1488.radiusSpread = i1489[8]
  i1488.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1489[9], i1488.radiusSpeed)
  i1488.radiusThickness = i1489[10]
  i1488.angle = i1489[11]
  i1488.length = i1489[12]
  i1488.boxThickness = new pc.Vec3( i1489[13], i1489[14], i1489[15] )
  i1488.meshShapeType = i1489[16]
  request.r(i1489[17], i1489[18], 0, i1488, 'mesh')
  request.r(i1489[19], i1489[20], 0, i1488, 'meshRenderer')
  request.r(i1489[21], i1489[22], 0, i1488, 'skinnedMeshRenderer')
  i1488.useMeshMaterialIndex = !!i1489[23]
  i1488.meshMaterialIndex = i1489[24]
  i1488.useMeshColors = !!i1489[25]
  i1488.normalOffset = i1489[26]
  i1488.arc = i1489[27]
  i1488.arcMode = i1489[28]
  i1488.arcSpread = i1489[29]
  i1488.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1489[30], i1488.arcSpeed)
  i1488.donutRadius = i1489[31]
  i1488.position = new pc.Vec3( i1489[32], i1489[33], i1489[34] )
  i1488.rotation = new pc.Vec3( i1489[35], i1489[36], i1489[37] )
  i1488.scale = new pc.Vec3( i1489[38], i1489[39], i1489[40] )
  return i1488
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1490 = root || new pc.ParticleSystemSizeBySpeed()
  var i1491 = data
  i1490.enabled = !!i1491[0]
  i1490.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1491[1], i1490.x)
  i1490.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1491[2], i1490.y)
  i1490.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1491[3], i1490.z)
  i1490.separateAxes = !!i1491[4]
  i1490.range = new pc.Vec2( i1491[5], i1491[6] )
  return i1490
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1492 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1493 = data
  i1492.enabled = !!i1493[0]
  i1492.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1493[1], i1492.x)
  i1492.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1493[2], i1492.y)
  i1492.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1493[3], i1492.z)
  i1492.separateAxes = !!i1493[4]
  return i1492
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1494 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1495 = data
  i1494.enabled = !!i1495[0]
  i1494.mode = i1495[1]
  i1494.animation = i1495[2]
  i1494.numTilesX = i1495[3]
  i1494.numTilesY = i1495[4]
  i1494.useRandomRow = !!i1495[5]
  i1494.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1495[6], i1494.frameOverTime)
  i1494.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1495[7], i1494.startFrame)
  i1494.cycleCount = i1495[8]
  i1494.rowIndex = i1495[9]
  i1494.flipU = i1495[10]
  i1494.flipV = i1495[11]
  i1494.spriteCount = i1495[12]
  var i1497 = i1495[13]
  var i1496 = []
  for(var i = 0; i < i1497.length; i += 2) {
  request.r(i1497[i + 0], i1497[i + 1], 2, i1496, '')
  }
  i1494.sprites = i1496
  return i1494
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1500 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1501 = data
  i1500.enabled = !!i1501[0]
  i1500.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[1], i1500.x)
  i1500.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[2], i1500.y)
  i1500.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[3], i1500.z)
  i1500.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[4], i1500.radial)
  i1500.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[5], i1500.speedModifier)
  i1500.space = i1501[6]
  i1500.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[7], i1500.orbitalX)
  i1500.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[8], i1500.orbitalY)
  i1500.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[9], i1500.orbitalZ)
  i1500.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[10], i1500.orbitalOffsetX)
  i1500.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[11], i1500.orbitalOffsetY)
  i1500.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1501[12], i1500.orbitalOffsetZ)
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1502 = root || new pc.ParticleSystemNoise()
  var i1503 = data
  i1502.enabled = !!i1503[0]
  i1502.separateAxes = !!i1503[1]
  i1502.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[2], i1502.strengthX)
  i1502.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[3], i1502.strengthY)
  i1502.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[4], i1502.strengthZ)
  i1502.frequency = i1503[5]
  i1502.damping = !!i1503[6]
  i1502.octaveCount = i1503[7]
  i1502.octaveMultiplier = i1503[8]
  i1502.octaveScale = i1503[9]
  i1502.quality = i1503[10]
  i1502.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[11], i1502.scrollSpeed)
  i1502.scrollSpeedMultiplier = i1503[12]
  i1502.remapEnabled = !!i1503[13]
  i1502.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[14], i1502.remapX)
  i1502.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[15], i1502.remapY)
  i1502.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[16], i1502.remapZ)
  i1502.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[17], i1502.positionAmount)
  i1502.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[18], i1502.rotationAmount)
  i1502.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1503[19], i1502.sizeAmount)
  return i1502
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1504 = root || new pc.ParticleSystemInheritVelocity()
  var i1505 = data
  i1504.enabled = !!i1505[0]
  i1504.mode = i1505[1]
  i1504.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1505[2], i1504.curve)
  return i1504
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1506 = root || new pc.ParticleSystemForceOverLifetime()
  var i1507 = data
  i1506.enabled = !!i1507[0]
  i1506.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1507[1], i1506.x)
  i1506.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1507[2], i1506.y)
  i1506.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1507[3], i1506.z)
  i1506.space = i1507[4]
  i1506.randomized = !!i1507[5]
  return i1506
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1508 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1509 = data
  i1508.enabled = !!i1509[0]
  i1508.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1509[1], i1508.limit)
  i1508.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1509[2], i1508.limitX)
  i1508.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1509[3], i1508.limitY)
  i1508.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1509[4], i1508.limitZ)
  i1508.dampen = i1509[5]
  i1508.separateAxes = !!i1509[6]
  i1508.space = i1509[7]
  i1508.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1509[8], i1508.drag)
  i1508.multiplyDragByParticleSize = !!i1509[9]
  i1508.multiplyDragByParticleVelocity = !!i1509[10]
  return i1508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1511 = data
  request.r(i1511[0], i1511[1], 0, i1510, 'mesh')
  i1510.meshCount = i1511[2]
  i1510.activeVertexStreamsCount = i1511[3]
  i1510.alignment = i1511[4]
  i1510.renderMode = i1511[5]
  i1510.sortMode = i1511[6]
  i1510.lengthScale = i1511[7]
  i1510.velocityScale = i1511[8]
  i1510.cameraVelocityScale = i1511[9]
  i1510.normalDirection = i1511[10]
  i1510.sortingFudge = i1511[11]
  i1510.minParticleSize = i1511[12]
  i1510.maxParticleSize = i1511[13]
  i1510.pivot = new pc.Vec3( i1511[14], i1511[15], i1511[16] )
  request.r(i1511[17], i1511[18], 0, i1510, 'trailMaterial')
  i1510.applyActiveColorSpace = !!i1511[19]
  i1510.enabled = !!i1511[20]
  request.r(i1511[21], i1511[22], 0, i1510, 'sharedMaterial')
  var i1513 = i1511[23]
  var i1512 = []
  for(var i = 0; i < i1513.length; i += 2) {
  request.r(i1513[i + 0], i1513[i + 1], 2, i1512, '')
  }
  i1510.sharedMaterials = i1512
  i1510.receiveShadows = !!i1511[24]
  i1510.shadowCastingMode = i1511[25]
  i1510.sortingLayerID = i1511[26]
  i1510.sortingOrder = i1511[27]
  i1510.lightmapIndex = i1511[28]
  i1510.lightmapSceneIndex = i1511[29]
  i1510.lightmapScaleOffset = new pc.Vec4( i1511[30], i1511[31], i1511[32], i1511[33] )
  i1510.lightProbeUsage = i1511[34]
  i1510.reflectionProbeUsage = i1511[35]
  return i1510
}

Deserializers["Spine.Unity.SkeletonSubmeshGraphic"] = function (request, data, root) {
  var i1516 = root || request.c( 'Spine.Unity.SkeletonSubmeshGraphic' )
  var i1517 = data
  request.r(i1517[0], i1517[1], 0, i1516, 'm_Material')
  i1516.m_Maskable = !!i1517[2]
  i1516.m_Color = new pc.Color(i1517[3], i1517[4], i1517[5], i1517[6])
  i1516.m_RaycastTarget = !!i1517[7]
  i1516.m_RaycastPadding = new pc.Vec4( i1517[8], i1517[9], i1517[10], i1517[11] )
  return i1516
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i1518 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i1519 = data
  i1518.targetIsSelf = !!i1519[0]
  request.r(i1519[1], i1519[2], 0, i1518, 'targetGO')
  i1518.tweenTargetIsTargetGO = !!i1519[3]
  i1518.delay = i1519[4]
  i1518.duration = i1519[5]
  i1518.easeType = i1519[6]
  i1518.easeCurve = new pc.AnimationCurve( { keys_flow: i1519[7] } )
  i1518.loopType = i1519[8]
  i1518.loops = i1519[9]
  i1518.id = i1519[10]
  i1518.isRelative = !!i1519[11]
  i1518.isFrom = !!i1519[12]
  i1518.isIndependentUpdate = !!i1519[13]
  i1518.autoKill = !!i1519[14]
  i1518.autoGenerate = !!i1519[15]
  i1518.isActive = !!i1519[16]
  i1518.isValid = !!i1519[17]
  request.r(i1519[18], i1519[19], 0, i1518, 'target')
  i1518.animationType = i1519[20]
  i1518.targetType = i1519[21]
  i1518.forcedTargetType = i1519[22]
  i1518.autoPlay = !!i1519[23]
  i1518.useTargetAsV3 = !!i1519[24]
  i1518.endValueFloat = i1519[25]
  i1518.endValueV3 = new pc.Vec3( i1519[26], i1519[27], i1519[28] )
  i1518.endValueV2 = new pc.Vec2( i1519[29], i1519[30] )
  i1518.endValueColor = new pc.Color(i1519[31], i1519[32], i1519[33], i1519[34])
  i1518.endValueString = i1519[35]
  i1518.endValueRect = UnityEngine.Rect.MinMaxRect(i1519[36], i1519[37], i1519[38], i1519[39])
  request.r(i1519[40], i1519[41], 0, i1518, 'endValueTransform')
  i1518.optionalBool0 = !!i1519[42]
  i1518.optionalBool1 = !!i1519[43]
  i1518.optionalFloat0 = i1519[44]
  i1518.optionalInt0 = i1519[45]
  i1518.optionalRotationMode = i1519[46]
  i1518.optionalScrambleMode = i1519[47]
  i1518.optionalShakeRandomnessMode = i1519[48]
  i1518.optionalString = i1519[49]
  i1518.updateType = i1519[50]
  i1518.isSpeedBased = !!i1519[51]
  i1518.hasOnStart = !!i1519[52]
  i1518.hasOnPlay = !!i1519[53]
  i1518.hasOnUpdate = !!i1519[54]
  i1518.hasOnStepComplete = !!i1519[55]
  i1518.hasOnComplete = !!i1519[56]
  i1518.hasOnTweenCreated = !!i1519[57]
  i1518.hasOnRewind = !!i1519[58]
  i1518.onStart = request.d('UnityEngine.Events.UnityEvent', i1519[59], i1518.onStart)
  i1518.onPlay = request.d('UnityEngine.Events.UnityEvent', i1519[60], i1518.onPlay)
  i1518.onUpdate = request.d('UnityEngine.Events.UnityEvent', i1519[61], i1518.onUpdate)
  i1518.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i1519[62], i1518.onStepComplete)
  i1518.onComplete = request.d('UnityEngine.Events.UnityEvent', i1519[63], i1518.onComplete)
  i1518.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i1519[64], i1518.onTweenCreated)
  i1518.onRewind = request.d('UnityEngine.Events.UnityEvent', i1519[65], i1518.onRewind)
  return i1518
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i1520 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i1521 = data
  i1520.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1521[0], i1520.m_PersistentCalls)
  return i1520
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1522 = root || request.c( 'UnityEngine.UI.Button' )
  var i1523 = data
  i1522.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1523[0], i1522.m_OnClick)
  i1522.m_Navigation = request.d('UnityEngine.UI.Navigation', i1523[1], i1522.m_Navigation)
  i1522.m_Transition = i1523[2]
  i1522.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1523[3], i1522.m_Colors)
  i1522.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1523[4], i1522.m_SpriteState)
  i1522.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1523[5], i1522.m_AnimationTriggers)
  i1522.m_Interactable = !!i1523[6]
  request.r(i1523[7], i1523[8], 0, i1522, 'm_TargetGraphic')
  return i1522
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1524 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1525 = data
  i1524.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1525[0], i1524.m_PersistentCalls)
  return i1524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1527 = data
  request.r(i1527[0], i1527[1], 0, i1526, 'clip')
  request.r(i1527[2], i1527[3], 0, i1526, 'outputAudioMixerGroup')
  i1526.playOnAwake = !!i1527[4]
  i1526.loop = !!i1527[5]
  i1526.time = i1527[6]
  i1526.volume = i1527[7]
  i1526.pitch = i1527[8]
  i1526.enabled = !!i1527[9]
  return i1526
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1528 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1529 = data
  request.r(i1529[0], i1529[1], 0, i1528, 'm_Texture')
  i1528.m_UVRect = UnityEngine.Rect.MinMaxRect(i1529[2], i1529[3], i1529[4], i1529[5])
  request.r(i1529[6], i1529[7], 0, i1528, 'm_Material')
  i1528.m_Maskable = !!i1529[8]
  i1528.m_Color = new pc.Color(i1529[9], i1529[10], i1529[11], i1529[12])
  i1528.m_RaycastTarget = !!i1529[13]
  i1528.m_RaycastPadding = new pc.Vec4( i1529[14], i1529[15], i1529[16], i1529[17] )
  return i1528
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1530 = root || request.c( 'LunaController' )
  var i1531 = data
  i1530.TimePlay = i1531[0]
  i1530.CountPlay = i1531[1]
  i1530.TryAgainLimit = i1531[2]
  i1530.BGColor = new pc.Color(i1531[3], i1531[4], i1531[5], i1531[6])
  i1530.GameBGColor = new pc.Color(i1531[7], i1531[8], i1531[9], i1531[10])
  i1530.LevelTextColor = new pc.Color(i1531[11], i1531[12], i1531[13], i1531[14])
  i1530.TitleTextColor = new pc.Color(i1531[15], i1531[16], i1531[17], i1531[18])
  i1530.SubBGColor = new pc.Color(i1531[19], i1531[20], i1531[21], i1531[22])
  request.r(i1531[23], i1531[24], 0, i1530, 'Logo')
  i1530.LogoScale = i1531[25]
  request.r(i1531[26], i1531[27], 0, i1530, 'tryAgain')
  var i1533 = i1531[28]
  var i1532 = []
  for(var i = 0; i < i1533.length; i += 2) {
  request.r(i1533[i + 0], i1533[i + 1], 2, i1532, '')
  }
  i1530.logoImages = i1532
  request.r(i1531[29], i1531[30], 0, i1530, 'time')
  request.r(i1531[31], i1531[32], 0, i1530, 'BGImage')
  request.r(i1531[33], i1531[34], 0, i1530, 'GameBGImage')
  request.r(i1531[35], i1531[36], 0, i1530, 'levelText')
  request.r(i1531[37], i1531[38], 0, i1530, 'titleText')
  request.r(i1531[39], i1531[40], 0, i1530, 'subBG')
  request.r(i1531[41], i1531[42], 0, i1530, 'endCard')
  var i1535 = i1531[43]
  var i1534 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1535.length; i += 2) {
  request.r(i1535[i + 0], i1535[i + 1], 1, i1534, '')
  }
  i1530.CTA = i1534
  i1530.count = i1531[44]
  i1530.complete = !!i1531[45]
  return i1530
}

Deserializers["LayoutController"] = function (request, data, root) {
  var i1540 = root || request.c( 'LayoutController' )
  var i1541 = data
  request.r(i1541[0], i1541[1], 0, i1540, 'CTA')
  i1540.hide = !!i1541[2]
  return i1540
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1542 = root || request.c( 'AudioController' )
  var i1543 = data
  request.r(i1543[0], i1543[1], 0, i1542, 'BGM')
  request.r(i1543[2], i1543[3], 0, i1542, 'musicSource')
  request.r(i1543[4], i1543[5], 0, i1542, 'SFXPool')
  return i1542
}

Deserializers["GameController"] = function (request, data, root) {
  var i1544 = root || request.c( 'GameController' )
  var i1545 = data
  i1544.OnEnd = request.d('System.Action', i1545[0], i1544.OnEnd)
  i1544.OnComplete = request.d('System.Action', i1545[1], i1544.OnComplete)
  i1544.OnRetry = request.d('System.Action', i1545[2], i1544.OnRetry)
  i1544.CompleteStep = request.d('System.Action', i1545[3], i1544.CompleteStep)
  var i1547 = i1545[4]
  var i1546 = new (System.Collections.Generic.List$1(Bridge.ns('AnimationController')))
  for(var i = 0; i < i1547.length; i += 2) {
  request.r(i1547[i + 0], i1547[i + 1], 1, i1546, '')
  }
  i1544.skeletons = i1546
  request.r(i1545[5], i1545[6], 0, i1544, 'winScene')
  request.r(i1545[7], i1545[8], 0, i1544, 'failScene')
  request.r(i1545[9], i1545[10], 0, i1544, 'stepSound')
  i1544.complete = !!i1545[11]
  i1544.currentStep = i1545[12]
  i1544.maxStep = i1545[13]
  request.r(i1545[14], i1545[15], 0, i1544, 'normalStep')
  request.r(i1545[16], i1545[17], 0, i1544, 'lastStep')
  request.r(i1545[18], i1545[19], 0, i1544, 'currentStepText')
  request.r(i1545[20], i1545[21], 0, i1544, 'maxStepText')
  request.r(i1545[22], i1545[23], 0, i1544, 'slider')
  i1544.DelayComplete = i1545[24]
  i1544.hideSubtitles = !!i1545[25]
  i1544.subTime = i1545[26]
  i1544.startSub = i1545[27]
  var i1549 = i1545[28]
  var i1548 = new (System.Collections.Generic.List$1(Bridge.ns('Sub')))
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.add(request.d('Sub', i1549[i + 0]));
  }
  i1544.subs = i1548
  request.r(i1545[29], i1545[30], 0, i1544, 'sub')
  request.r(i1545[31], i1545[32], 0, i1544, 'subText')
  return i1544
}

Deserializers["System.Action"] = function (request, data, root) {
  var i1550 = root || request.c( 'System.Action' )
  var i1551 = data
  return i1550
}

Deserializers["Sub"] = function (request, data, root) {
  var i1556 = root || request.c( 'Sub' )
  var i1557 = data
  request.r(i1557[0], i1557[1], 0, i1556, 'Item')
  i1556.Delay = i1557[2]
  i1556.SubText = i1557[3]
  return i1556
}

Deserializers["Level114Gameplay"] = function (request, data, root) {
  var i1558 = root || request.c( 'Level114Gameplay' )
  var i1559 = data
  request.r(i1559[0], i1559[1], 0, i1558, 'game')
  request.r(i1559[2], i1559[3], 0, i1558, 'girl')
  var i1561 = i1559[4]
  var i1560 = []
  for(var i = 0; i < i1561.length; i += 2) {
  request.r(i1561[i + 0], i1561[i + 1], 2, i1560, '')
  }
  i1558.men = i1560
  request.r(i1559[5], i1559[6], 0, i1558, 'board')
  request.r(i1559[7], i1559[8], 0, i1558, 'body')
  request.r(i1559[9], i1559[10], 0, i1558, 'hairTarget')
  var i1563 = i1559[11]
  var i1562 = []
  for(var i = 0; i < i1563.length; i += 2) {
  request.r(i1563[i + 0], i1563[i + 1], 2, i1562, '')
  }
  i1558.items = i1562
  request.r(i1559[12], i1559[13], 0, i1558, 'makeupStars')
  request.r(i1559[14], i1559[15], 0, i1558, 'dressStars')
  request.r(i1559[16], i1559[17], 0, i1558, 'doorOpen')
  request.r(i1559[18], i1559[19], 0, i1558, 'doorClosed')
  var i1565 = i1559[20]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('Level114Gameplay+ItemSoundGroup', i1565[i + 0]) );
  }
  i1558.itemSounds = i1564
  var i1567 = i1559[21]
  var i1566 = []
  for(var i = 0; i < i1567.length; i += 1) {
    i1566.push( request.d('Sound', i1567[i + 0]) );
  }
  i1558.haircutSounds = i1566
  var i1569 = i1559[22]
  var i1568 = []
  for(var i = 0; i < i1569.length; i += 1) {
    i1568.push( request.d('Sound', i1569[i + 0]) );
  }
  i1558.winSounds = i1568
  return i1558
}

Deserializers["Level114Gameplay+ItemSoundGroup"] = function (request, data, root) {
  var i1576 = root || request.c( 'Level114Gameplay+ItemSoundGroup' )
  var i1577 = data
  i1576.item = i1577[0]
  var i1579 = i1577[1]
  var i1578 = []
  for(var i = 0; i < i1579.length; i += 1) {
    i1578.push( request.d('Sound', i1579[i + 0]) );
  }
  i1576.cues = i1578
  return i1576
}

Deserializers["Sound"] = function (request, data, root) {
  var i1582 = root || request.c( 'Sound' )
  var i1583 = data
  i1582.TimeDelay = i1583[0]
  request.r(i1583[1], i1583[2], 0, i1582, 'Clip')
  return i1582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1585 = data
  i1584.ambientIntensity = i1585[0]
  i1584.reflectionIntensity = i1585[1]
  i1584.ambientMode = i1585[2]
  i1584.ambientLight = new pc.Color(i1585[3], i1585[4], i1585[5], i1585[6])
  i1584.ambientSkyColor = new pc.Color(i1585[7], i1585[8], i1585[9], i1585[10])
  i1584.ambientGroundColor = new pc.Color(i1585[11], i1585[12], i1585[13], i1585[14])
  i1584.ambientEquatorColor = new pc.Color(i1585[15], i1585[16], i1585[17], i1585[18])
  i1584.fogColor = new pc.Color(i1585[19], i1585[20], i1585[21], i1585[22])
  i1584.fogEndDistance = i1585[23]
  i1584.fogStartDistance = i1585[24]
  i1584.fogDensity = i1585[25]
  i1584.fog = !!i1585[26]
  request.r(i1585[27], i1585[28], 0, i1584, 'skybox')
  i1584.fogMode = i1585[29]
  var i1587 = i1585[30]
  var i1586 = []
  for(var i = 0; i < i1587.length; i += 1) {
    i1586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1587[i + 0]) );
  }
  i1584.lightmaps = i1586
  i1584.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1585[31], i1584.lightProbes)
  i1584.lightmapsMode = i1585[32]
  i1584.mixedBakeMode = i1585[33]
  i1584.environmentLightingMode = i1585[34]
  i1584.ambientProbe = new pc.SphericalHarmonicsL2(i1585[35])
  request.r(i1585[36], i1585[37], 0, i1584, 'customReflection')
  request.r(i1585[38], i1585[39], 0, i1584, 'defaultReflection')
  i1584.defaultReflectionMode = i1585[40]
  i1584.defaultReflectionResolution = i1585[41]
  i1584.sunLightObjectId = i1585[42]
  i1584.pixelLightCount = i1585[43]
  i1584.defaultReflectionHDR = !!i1585[44]
  i1584.hasLightDataAsset = !!i1585[45]
  i1584.hasManualGenerate = !!i1585[46]
  return i1584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1591 = data
  request.r(i1591[0], i1591[1], 0, i1590, 'lightmapColor')
  request.r(i1591[2], i1591[3], 0, i1590, 'lightmapDirection')
  request.r(i1591[4], i1591[5], 0, i1590, 'shadowMask')
  return i1590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1592 = root || new UnityEngine.LightProbes()
  var i1593 = data
  return i1592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1601 = data
  var i1603 = i1601[0]
  var i1602 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1603.length; i += 1) {
    i1602.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1603[i + 0]));
  }
  i1600.ShaderCompilationErrors = i1602
  i1600.name = i1601[1]
  i1600.guid = i1601[2]
  var i1605 = i1601[3]
  var i1604 = []
  for(var i = 0; i < i1605.length; i += 1) {
    i1604.push( i1605[i + 0] );
  }
  i1600.shaderDefinedKeywords = i1604
  var i1607 = i1601[4]
  var i1606 = []
  for(var i = 0; i < i1607.length; i += 1) {
    i1606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1607[i + 0]) );
  }
  i1600.passes = i1606
  var i1609 = i1601[5]
  var i1608 = []
  for(var i = 0; i < i1609.length; i += 1) {
    i1608.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1609[i + 0]) );
  }
  i1600.usePasses = i1608
  var i1611 = i1601[6]
  var i1610 = []
  for(var i = 0; i < i1611.length; i += 1) {
    i1610.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1611[i + 0]) );
  }
  i1600.defaultParameterValues = i1610
  request.r(i1601[7], i1601[8], 0, i1600, 'unityFallbackShader')
  i1600.readDepth = !!i1601[9]
  i1600.hasDepthOnlyPass = !!i1601[10]
  i1600.isCreatedByShaderGraph = !!i1601[11]
  i1600.disableBatching = !!i1601[12]
  i1600.compiled = !!i1601[13]
  return i1600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1615 = data
  i1614.shaderName = i1615[0]
  i1614.errorMessage = i1615[1]
  return i1614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1618 = root || new pc.UnityShaderPass()
  var i1619 = data
  i1618.id = i1619[0]
  i1618.subShaderIndex = i1619[1]
  i1618.name = i1619[2]
  i1618.passType = i1619[3]
  i1618.grabPassTextureName = i1619[4]
  i1618.usePass = !!i1619[5]
  i1618.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[6], i1618.zTest)
  i1618.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[7], i1618.zWrite)
  i1618.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[8], i1618.culling)
  i1618.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1619[9], i1618.blending)
  i1618.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1619[10], i1618.alphaBlending)
  i1618.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[11], i1618.colorWriteMask)
  i1618.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[12], i1618.offsetUnits)
  i1618.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[13], i1618.offsetFactor)
  i1618.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[14], i1618.stencilRef)
  i1618.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[15], i1618.stencilReadMask)
  i1618.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1619[16], i1618.stencilWriteMask)
  i1618.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1619[17], i1618.stencilOp)
  i1618.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1619[18], i1618.stencilOpFront)
  i1618.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1619[19], i1618.stencilOpBack)
  var i1621 = i1619[20]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1621[i + 0]) );
  }
  i1618.tags = i1620
  var i1623 = i1619[21]
  var i1622 = []
  for(var i = 0; i < i1623.length; i += 1) {
    i1622.push( i1623[i + 0] );
  }
  i1618.passDefinedKeywords = i1622
  var i1625 = i1619[22]
  var i1624 = []
  for(var i = 0; i < i1625.length; i += 1) {
    i1624.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1625[i + 0]) );
  }
  i1618.passDefinedKeywordGroups = i1624
  var i1627 = i1619[23]
  var i1626 = []
  for(var i = 0; i < i1627.length; i += 1) {
    i1626.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1627[i + 0]) );
  }
  i1618.variants = i1626
  var i1629 = i1619[24]
  var i1628 = []
  for(var i = 0; i < i1629.length; i += 1) {
    i1628.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1629[i + 0]) );
  }
  i1618.excludedVariants = i1628
  i1618.hasDepthReader = !!i1619[25]
  return i1618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1631 = data
  i1630.val = i1631[0]
  i1630.name = i1631[1]
  return i1630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1633 = data
  i1632.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1633[0], i1632.src)
  i1632.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1633[1], i1632.dst)
  i1632.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1633[2], i1632.op)
  return i1632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1635 = data
  i1634.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1635[0], i1634.pass)
  i1634.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1635[1], i1634.fail)
  i1634.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1635[2], i1634.zFail)
  i1634.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1635[3], i1634.comp)
  return i1634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1639 = data
  i1638.name = i1639[0]
  i1638.value = i1639[1]
  return i1638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1643 = data
  var i1645 = i1643[0]
  var i1644 = []
  for(var i = 0; i < i1645.length; i += 1) {
    i1644.push( i1645[i + 0] );
  }
  i1642.keywords = i1644
  i1642.hasDiscard = !!i1643[1]
  return i1642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1649 = data
  i1648.passId = i1649[0]
  i1648.subShaderIndex = i1649[1]
  var i1651 = i1649[2]
  var i1650 = []
  for(var i = 0; i < i1651.length; i += 1) {
    i1650.push( i1651[i + 0] );
  }
  i1648.keywords = i1650
  i1648.vertexProgram = i1649[3]
  i1648.fragmentProgram = i1649[4]
  i1648.exportedForWebGl2 = !!i1649[5]
  i1648.readDepth = !!i1649[6]
  return i1648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1655 = data
  request.r(i1655[0], i1655[1], 0, i1654, 'shader')
  i1654.pass = i1655[2]
  return i1654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1659 = data
  i1658.name = i1659[0]
  i1658.type = i1659[1]
  i1658.value = new pc.Vec4( i1659[2], i1659[3], i1659[4], i1659[5] )
  i1658.textureValue = i1659[6]
  i1658.shaderPropertyFlag = i1659[7]
  return i1658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1660 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1661 = data
  i1660.name = i1661[0]
  request.r(i1661[1], i1661[2], 0, i1660, 'texture')
  i1660.aabb = i1661[3]
  i1660.vertices = i1661[4]
  i1660.triangles = i1661[5]
  i1660.textureRect = UnityEngine.Rect.MinMaxRect(i1661[6], i1661[7], i1661[8], i1661[9])
  i1660.packedRect = UnityEngine.Rect.MinMaxRect(i1661[10], i1661[11], i1661[12], i1661[13])
  i1660.border = new pc.Vec4( i1661[14], i1661[15], i1661[16], i1661[17] )
  i1660.transparency = i1661[18]
  i1660.bounds = i1661[19]
  i1660.pixelsPerUnit = i1661[20]
  i1660.textureWidth = i1661[21]
  i1660.textureHeight = i1661[22]
  i1660.nativeSize = new pc.Vec2( i1661[23], i1661[24] )
  i1660.pivot = new pc.Vec2( i1661[25], i1661[26] )
  i1660.textureRectOffset = new pc.Vec2( i1661[27], i1661[28] )
  return i1660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1663 = data
  i1662.name = i1663[0]
  return i1662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1665 = data
  i1664.name = i1665[0]
  i1664.ascent = i1665[1]
  i1664.originalLineHeight = i1665[2]
  i1664.fontSize = i1665[3]
  var i1667 = i1665[4]
  var i1666 = []
  for(var i = 0; i < i1667.length; i += 1) {
    i1666.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1667[i + 0]) );
  }
  i1664.characterInfo = i1666
  request.r(i1665[5], i1665[6], 0, i1664, 'texture')
  i1664.originalFontSize = i1665[7]
  return i1664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1671 = data
  i1670.index = i1671[0]
  i1670.advance = i1671[1]
  i1670.bearing = i1671[2]
  i1670.glyphWidth = i1671[3]
  i1670.glyphHeight = i1671[4]
  i1670.minX = i1671[5]
  i1670.maxX = i1671[6]
  i1670.minY = i1671[7]
  i1670.maxY = i1671[8]
  i1670.uvBottomLeftX = i1671[9]
  i1670.uvBottomLeftY = i1671[10]
  i1670.uvBottomRightX = i1671[11]
  i1670.uvBottomRightY = i1671[12]
  i1670.uvTopLeftX = i1671[13]
  i1670.uvTopLeftY = i1671[14]
  i1670.uvTopRightX = i1671[15]
  i1670.uvTopRightY = i1671[16]
  return i1670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1673 = data
  i1672.name = i1673[0]
  i1672.bytes64 = i1673[1]
  i1672.data = i1673[2]
  return i1672
}

Deserializers["Spine.Unity.SkeletonDataAsset"] = function (request, data, root) {
  var i1674 = root || request.c( 'Spine.Unity.SkeletonDataAsset' )
  var i1675 = data
  var i1677 = i1675[0]
  var i1676 = []
  for(var i = 0; i < i1677.length; i += 2) {
  request.r(i1677[i + 0], i1677[i + 1], 2, i1676, '')
  }
  i1674.atlasAssets = i1676
  i1674.scale = i1675[1]
  request.r(i1675[2], i1675[3], 0, i1674, 'skeletonJSON')
  i1674.isUpgradingBlendModeMaterials = !!i1675[4]
  i1674.blendModeMaterials = request.d('Spine.Unity.BlendModeMaterials', i1675[5], i1674.blendModeMaterials)
  var i1679 = i1675[6]
  var i1678 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.SkeletonDataModifierAsset')))
  for(var i = 0; i < i1679.length; i += 2) {
  request.r(i1679[i + 0], i1679[i + 1], 1, i1678, '')
  }
  i1674.skeletonDataModifiers = i1678
  var i1681 = i1675[7]
  var i1680 = []
  for(var i = 0; i < i1681.length; i += 1) {
    i1680.push( i1681[i + 0] );
  }
  i1674.fromAnimation = i1680
  var i1683 = i1675[8]
  var i1682 = []
  for(var i = 0; i < i1683.length; i += 1) {
    i1682.push( i1683[i + 0] );
  }
  i1674.toAnimation = i1682
  i1674.duration = i1675[9]
  i1674.defaultMix = i1675[10]
  request.r(i1675[11], i1675[12], 0, i1674, 'controller')
  return i1674
}

Deserializers["Spine.Unity.BlendModeMaterials"] = function (request, data, root) {
  var i1686 = root || request.c( 'Spine.Unity.BlendModeMaterials' )
  var i1687 = data
  i1686.applyAdditiveMaterial = !!i1687[0]
  var i1689 = i1687[1]
  var i1688 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1689.length; i += 1) {
    i1688.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1689[i + 0]));
  }
  i1686.additiveMaterials = i1688
  var i1691 = i1687[2]
  var i1690 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1691.length; i += 1) {
    i1690.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1691[i + 0]));
  }
  i1686.multiplyMaterials = i1690
  var i1693 = i1687[3]
  var i1692 = new (System.Collections.Generic.List$1(Bridge.ns('Spine.Unity.BlendModeMaterials+ReplacementMaterial')))
  for(var i = 0; i < i1693.length; i += 1) {
    i1692.add(request.d('Spine.Unity.BlendModeMaterials+ReplacementMaterial', i1693[i + 0]));
  }
  i1686.screenMaterials = i1692
  i1686.requiresBlendModeMaterials = !!i1687[4]
  return i1686
}

Deserializers["Spine.Unity.BlendModeMaterials+ReplacementMaterial"] = function (request, data, root) {
  var i1696 = root || request.c( 'Spine.Unity.BlendModeMaterials+ReplacementMaterial' )
  var i1697 = data
  i1696.pageName = i1697[0]
  request.r(i1697[1], i1697[2], 0, i1696, 'material')
  return i1696
}

Deserializers["Spine.Unity.SpineAtlasAsset"] = function (request, data, root) {
  var i1700 = root || request.c( 'Spine.Unity.SpineAtlasAsset' )
  var i1701 = data
  request.r(i1701[0], i1701[1], 0, i1700, 'atlasFile')
  var i1703 = i1701[2]
  var i1702 = []
  for(var i = 0; i < i1703.length; i += 2) {
  request.r(i1703[i + 0], i1703[i + 1], 2, i1702, '')
  }
  i1700.materials = i1702
  i1700.textureLoadingMode = i1701[3]
  request.r(i1701[4], i1701[5], 0, i1700, 'onDemandTextureLoader')
  return i1700
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1704 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1705 = data
  i1704.useSafeMode = !!i1705[0]
  i1704.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1705[1], i1704.safeModeOptions)
  i1704.timeScale = i1705[2]
  i1704.unscaledTimeScale = i1705[3]
  i1704.useSmoothDeltaTime = !!i1705[4]
  i1704.maxSmoothUnscaledTime = i1705[5]
  i1704.rewindCallbackMode = i1705[6]
  i1704.showUnityEditorReport = !!i1705[7]
  i1704.logBehaviour = i1705[8]
  i1704.drawGizmos = !!i1705[9]
  i1704.defaultRecyclable = !!i1705[10]
  i1704.defaultAutoPlay = i1705[11]
  i1704.defaultUpdateType = i1705[12]
  i1704.defaultTimeScaleIndependent = !!i1705[13]
  i1704.defaultEaseType = i1705[14]
  i1704.defaultEaseOvershootOrAmplitude = i1705[15]
  i1704.defaultEasePeriod = i1705[16]
  i1704.defaultAutoKill = !!i1705[17]
  i1704.defaultLoopType = i1705[18]
  i1704.debugMode = !!i1705[19]
  i1704.debugStoreTargetId = !!i1705[20]
  i1704.showPreviewPanel = !!i1705[21]
  i1704.storeSettingsLocation = i1705[22]
  i1704.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1705[23], i1704.modules)
  i1704.createASMDEF = !!i1705[24]
  i1704.showPlayingTweens = !!i1705[25]
  i1704.showPausedTweens = !!i1705[26]
  return i1704
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1706 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1707 = data
  i1706.logBehaviour = i1707[0]
  i1706.nestedTweenFailureBehaviour = i1707[1]
  return i1706
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1708 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1709 = data
  i1708.showPanel = !!i1709[0]
  i1708.audioEnabled = !!i1709[1]
  i1708.physicsEnabled = !!i1709[2]
  i1708.physics2DEnabled = !!i1709[3]
  i1708.spriteEnabled = !!i1709[4]
  i1708.uiEnabled = !!i1709[5]
  i1708.textMeshProEnabled = !!i1709[6]
  i1708.tk2DEnabled = !!i1709[7]
  i1708.deAudioEnabled = !!i1709[8]
  i1708.deUnityExtendedEnabled = !!i1709[9]
  i1708.epoOutlineEnabled = !!i1709[10]
  return i1708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1711 = data
  var i1713 = i1711[0]
  var i1712 = []
  for(var i = 0; i < i1713.length; i += 1) {
    i1712.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1713[i + 0]) );
  }
  i1710.files = i1712
  i1710.componentToPrefabIds = i1711[1]
  return i1710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1717 = data
  i1716.path = i1717[0]
  request.r(i1717[1], i1717[2], 0, i1716, 'unityObject')
  return i1716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1719 = data
  var i1721 = i1719[0]
  var i1720 = []
  for(var i = 0; i < i1721.length; i += 1) {
    i1720.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1721[i + 0]) );
  }
  i1718.scriptsExecutionOrder = i1720
  var i1723 = i1719[1]
  var i1722 = []
  for(var i = 0; i < i1723.length; i += 1) {
    i1722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1723[i + 0]) );
  }
  i1718.sortingLayers = i1722
  var i1725 = i1719[2]
  var i1724 = []
  for(var i = 0; i < i1725.length; i += 1) {
    i1724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1725[i + 0]) );
  }
  i1718.cullingLayers = i1724
  i1718.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1719[3], i1718.timeSettings)
  i1718.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1719[4], i1718.physicsSettings)
  i1718.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1719[5], i1718.physics2DSettings)
  i1718.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1719[6], i1718.qualitySettings)
  i1718.enableRealtimeShadows = !!i1719[7]
  i1718.enableAutoInstancing = !!i1719[8]
  i1718.enableStaticBatching = !!i1719[9]
  i1718.enableDynamicBatching = !!i1719[10]
  i1718.usePreservativeDynamicBatching = !!i1719[11]
  i1718.lightmapEncodingQuality = i1719[12]
  i1718.desiredColorSpace = i1719[13]
  var i1727 = i1719[14]
  var i1726 = []
  for(var i = 0; i < i1727.length; i += 1) {
    i1726.push( i1727[i + 0] );
  }
  i1718.allTags = i1726
  return i1718
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1731 = data
  i1730.name = i1731[0]
  i1730.value = i1731[1]
  return i1730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1735 = data
  i1734.id = i1735[0]
  i1734.name = i1735[1]
  i1734.value = i1735[2]
  return i1734
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1739 = data
  i1738.id = i1739[0]
  i1738.name = i1739[1]
  return i1738
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1741 = data
  i1740.fixedDeltaTime = i1741[0]
  i1740.maximumDeltaTime = i1741[1]
  i1740.timeScale = i1741[2]
  i1740.maximumParticleTimestep = i1741[3]
  return i1740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1742 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1743 = data
  i1742.gravity = new pc.Vec3( i1743[0], i1743[1], i1743[2] )
  i1742.defaultSolverIterations = i1743[3]
  i1742.bounceThreshold = i1743[4]
  i1742.autoSyncTransforms = !!i1743[5]
  i1742.autoSimulation = !!i1743[6]
  var i1745 = i1743[7]
  var i1744 = []
  for(var i = 0; i < i1745.length; i += 1) {
    i1744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1745[i + 0]) );
  }
  i1742.collisionMatrix = i1744
  return i1742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1749 = data
  i1748.enabled = !!i1749[0]
  i1748.layerId = i1749[1]
  i1748.otherLayerId = i1749[2]
  return i1748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1751 = data
  request.r(i1751[0], i1751[1], 0, i1750, 'material')
  i1750.gravity = new pc.Vec2( i1751[2], i1751[3] )
  i1750.positionIterations = i1751[4]
  i1750.velocityIterations = i1751[5]
  i1750.velocityThreshold = i1751[6]
  i1750.maxLinearCorrection = i1751[7]
  i1750.maxAngularCorrection = i1751[8]
  i1750.maxTranslationSpeed = i1751[9]
  i1750.maxRotationSpeed = i1751[10]
  i1750.baumgarteScale = i1751[11]
  i1750.baumgarteTOIScale = i1751[12]
  i1750.timeToSleep = i1751[13]
  i1750.linearSleepTolerance = i1751[14]
  i1750.angularSleepTolerance = i1751[15]
  i1750.defaultContactOffset = i1751[16]
  i1750.autoSimulation = !!i1751[17]
  i1750.queriesHitTriggers = !!i1751[18]
  i1750.queriesStartInColliders = !!i1751[19]
  i1750.callbacksOnDisable = !!i1751[20]
  i1750.reuseCollisionCallbacks = !!i1751[21]
  i1750.autoSyncTransforms = !!i1751[22]
  var i1753 = i1751[23]
  var i1752 = []
  for(var i = 0; i < i1753.length; i += 1) {
    i1752.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1753[i + 0]) );
  }
  i1750.collisionMatrix = i1752
  return i1750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1757 = data
  i1756.enabled = !!i1757[0]
  i1756.layerId = i1757[1]
  i1756.otherLayerId = i1757[2]
  return i1756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1759 = data
  var i1761 = i1759[0]
  var i1760 = []
  for(var i = 0; i < i1761.length; i += 1) {
    i1760.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1761[i + 0]) );
  }
  i1758.qualityLevels = i1760
  var i1763 = i1759[1]
  var i1762 = []
  for(var i = 0; i < i1763.length; i += 1) {
    i1762.push( i1763[i + 0] );
  }
  i1758.names = i1762
  i1758.shadows = i1759[2]
  i1758.anisotropicFiltering = i1759[3]
  i1758.antiAliasing = i1759[4]
  i1758.lodBias = i1759[5]
  i1758.shadowCascades = i1759[6]
  i1758.shadowDistance = i1759[7]
  i1758.shadowmaskMode = i1759[8]
  i1758.shadowProjection = i1759[9]
  i1758.shadowResolution = i1759[10]
  i1758.softParticles = !!i1759[11]
  i1758.softVegetation = !!i1759[12]
  i1758.activeColorSpace = i1759[13]
  i1758.desiredColorSpace = i1759[14]
  i1758.masterTextureLimit = i1759[15]
  i1758.maxQueuedFrames = i1759[16]
  i1758.particleRaycastBudget = i1759[17]
  i1758.pixelLightCount = i1759[18]
  i1758.realtimeReflectionProbes = !!i1759[19]
  i1758.shadowCascade2Split = i1759[20]
  i1758.shadowCascade4Split = new pc.Vec3( i1759[21], i1759[22], i1759[23] )
  i1758.streamingMipmapsActive = !!i1759[24]
  i1758.vSyncCount = i1759[25]
  i1758.asyncUploadBufferSize = i1759[26]
  i1758.asyncUploadTimeSlice = i1759[27]
  i1758.billboardsFaceCameraPosition = !!i1759[28]
  i1758.shadowNearPlaneOffset = i1759[29]
  i1758.streamingMipmapsMemoryBudget = i1759[30]
  i1758.maximumLODLevel = i1759[31]
  i1758.streamingMipmapsAddAllCameras = !!i1759[32]
  i1758.streamingMipmapsMaxLevelReduction = i1759[33]
  i1758.streamingMipmapsRenderersPerFrame = i1759[34]
  i1758.resolutionScalingFixedDPIFactor = i1759[35]
  i1758.streamingMipmapsMaxFileIORequests = i1759[36]
  i1758.currentQualityLevel = i1759[37]
  return i1758
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1766 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1767 = data
  request.r(i1767[0], i1767[1], 0, i1766, 'm_ObjectArgument')
  i1766.m_ObjectArgumentAssemblyTypeName = i1767[2]
  i1766.m_IntArgument = i1767[3]
  i1766.m_FloatArgument = i1767[4]
  i1766.m_StringArgument = i1767[5]
  i1766.m_BoolArgument = !!i1767[6]
  return i1766
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"41":[42],"43":[42],"44":[42],"45":[42],"46":[42],"47":[42],"48":[49],"50":[2],"51":[52],"53":[52],"54":[52],"55":[52],"56":[52],"57":[52],"58":[59],"60":[59],"61":[59],"62":[59],"63":[59],"64":[59],"65":[59],"66":[59],"67":[59],"68":[59],"69":[59],"70":[59],"71":[59],"72":[2],"73":[74],"75":[76],"77":[76],"8":[7],"78":[18],"79":[80],"81":[7],"26":[11,7],"82":[74],"18":[11,7],"83":[84,74],"85":[74,86],"87":[74],"88":[52],"89":[59],"90":[80],"91":[92],"93":[94],"95":[2],"96":[97],"98":[7],"99":[11,7],"100":[74],"101":[11,7],"102":[7],"103":[7],"104":[74,7],"105":[7,11],"106":[107],"108":[107],"109":[107],"110":[7],"111":[7],"10":[8],"12":[11,7],"112":[7],"9":[8],"113":[7],"114":[7],"115":[7],"116":[7],"117":[7],"118":[7],"119":[7],"17":[7],"120":[7],"32":[11,7],"121":[7],"122":[7],"123":[7],"16":[7],"13":[11,7],"124":[7],"125":[5],"126":[5],"6":[5],"127":[5],"128":[2],"129":[2]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.UI.Text","UnityEngine.Font","UnityEngine.Sprite","UnityEngine.UI.Slider","UnityEngine.UI.Mask","Spine.Unity.SkeletonGraphic","Spine.Unity.SkeletonDataAsset","UnityEngine.Material","UnityEngine.MonoBehaviour","Level114Item","Level114Gameplay","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","Spine.Unity.SkeletonSubmeshGraphic","UnityEngine.GameObject","DG.Tweening.DOTweenAnimation","UnityEngine.UI.Button","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.UI.RawImage","LunaController","LayoutController","AudioController","UnityEngine.Transform","GameController","Spine.Unity.SpineAtlasAsset","UnityEngine.TextAsset","DG.Tweening.Core.DOTweenSettings","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AnimationController","Spine.Unity.EditorSkeletonPlayer","Spine.Unity.ISkeletonAnimation","Spine.Unity.BoneFollowerGraphic","Spine.Unity.SkeletonAnimation","Spine.Unity.SkeletonMecanim","UnityEngine.Animator","Spine.Unity.SkeletonPartsRenderer","UnityEngine.MeshFilter","Spine.Unity.SkeletonRenderer","Spine.Unity.FollowLocationRigidbody","Spine.Unity.FollowLocationRigidbody2D","Spine.Unity.SkeletonUtility","Spine.Unity.SkeletonUtilityConstraint","Spine.Unity.SkeletonUtilityBone","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BMTP_Luna";

Deserializers.lunaInitializationTime = "12/01/2026 08:40:36";

Deserializers.lunaDaysRunning = "0.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_BEQ_V42_NgocNDL";

Deserializers.lunaAppID = "29138";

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

Deserializers.buildID = "8133b615-1716-4ddf-82dd-f22ccc333e0a";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"],["Spine","Unity","AttachmentTools","AtlasUtilities","Init"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

