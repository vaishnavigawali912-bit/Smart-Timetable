import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/timetable";
import Common "../types/common";

mixin (
  classes : List.List<Types.ClassEntry>,
  nextClassId : Common.Counter,
) {
  public func addClassEntry(input : Types.ClassInput) : async Types.AddResult {
    Runtime.trap("not implemented");
  };

  public func updateClassEntry(id : Common.ClassId, input : Types.ClassInput) : async Types.UpdateResult {
    Runtime.trap("not implemented");
  };

  public func deleteClassEntry(id : Common.ClassId) : async Types.DeleteResult {
    Runtime.trap("not implemented");
  };

  public query func getClasses() : async [Types.ClassEntry] {
    Runtime.trap("not implemented");
  };
};
