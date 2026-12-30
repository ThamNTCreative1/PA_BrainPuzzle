// [Bridge.Ref] (truyền struct theo tham chiếu, Project Diagnostics của Luna gợi ý) chỉ có trong compiler của Luna.
// Stub rỗng này để Unity Editor biên dịch được.
// PHẢI nằm trong thư mục tên "Editor": Luna bỏ qua **/Editor/, còn Unity vẫn gộp vào spine-csharp.dll vì thư mục nằm dưới spine-csharp.asmdef.
// Đưa ra ngoài (kể cả bọc #if !UNITY_LUNA) -> Luna báo LP2007 "Namespace 'Bridge' uses reserved name 'Bridge'".
namespace Bridge {
	[System.AttributeUsage(System.AttributeTargets.All)]
	public sealed class RefAttribute : System.Attribute { }
}
