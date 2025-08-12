namespace backend.Entities;

public class SubTask
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public bool IsCompleted { get; set; }
    public int TodoId { get; set; }
}
